const { Pool } = require('pg');
const path = require('path');
const catalog = require(path.join(__dirname, '..', 'src', 'data', 'catalog.json'));

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

// Render's internal connection string needs no SSL; external URLs do.
const needsSsl = process.env.PGSSL === 'true' || /render\.com/.test(connectionString);
const pool = new Pool({ connectionString, ssl: needsSsl ? { rejectUnauthorized: false } : false });

const photo = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      slug TEXT PRIMARY KEY,
      name_en TEXT NOT NULL,
      name_bn TEXT NOT NULL,
      icon TEXT,
      image TEXT,
      sort INT DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS products (
      id INT PRIMARY KEY,
      name TEXT NOT NULL,
      brand TEXT NOT NULL,
      category TEXT REFERENCES categories(slug),
      price INT NOT NULL,
      old_price INT,
      rating NUMERIC(2,1) DEFAULT 0,
      reviews INT DEFAULT 0,
      stock INT DEFAULT 0,
      badge TEXT,
      featured BOOLEAN DEFAULT FALSE,
      images JSONB DEFAULT '[]',
      description_en TEXT,
      description_bn TEXT,
      specs JSONB DEFAULT '{}'
    );
    ALTER TABLE products ADD COLUMN IF NOT EXISTS edited_at TIMESTAMPTZ;
    ALTER TABLE products ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE;
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone TEXT DEFAULT '',
      address TEXT DEFAULT '',
      city TEXT DEFAULT 'Dhaka',
      created_at TIMESTAMPTZ DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      user_id INT REFERENCES users(id) ON DELETE SET NULL,
      customer JSONB NOT NULL,
      items JSONB NOT NULL,
      subtotal INT NOT NULL,
      shipping INT NOT NULL,
      total INT NOT NULL,
      payment TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Processing',
      created_at TIMESTAMPTZ DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      kind TEXT NOT NULL,
      name TEXT,
      email TEXT NOT NULL,
      subject TEXT,
      body TEXT,
      created_at TIMESTAMPTZ DEFAULT now()
    );
    ALTER TABLE messages ADD COLUMN IF NOT EXISTS answered BOOLEAN NOT NULL DEFAULT FALSE;
  `);
}

// Keeps the catalogue in sync with src/data/catalog.json on every start.
// Stock is only set for new products so sales are not overwritten, and products that were
// changed in the admin panel (edited_at) keep those changes.
async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const c of catalog.categories) {
      await client.query(
        `INSERT INTO categories (slug, name_en, name_bn, icon, image, sort) VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (slug) DO UPDATE SET name_en=$2, name_bn=$3, icon=$4, image=$5, sort=$6`,
        [c.slug, c.name.en, c.name.bn, c.icon, photo(c.photo, 600), c.sort]
      );
    }
    for (const p of catalog.products) {
      await client.query(
        `INSERT INTO products (id, name, brand, category, price, old_price, rating, reviews, stock, badge, featured, images, description_en, description_bn, specs)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         ON CONFLICT (id) DO UPDATE SET name=$2, brand=$3, category=$4, price=$5, old_price=$6, rating=$7, reviews=$8,
           badge=$10, featured=$11, images=$12, description_en=$13, description_bn=$14, specs=$15
         WHERE products.edited_at IS NULL`,
        [
          p.id, p.name, p.brand, p.category, p.price, p.oldPrice, p.rating, p.reviews, p.stock, p.badge, p.featured,
          JSON.stringify(p.photos.map(id => photo(id))), p.description.en, p.description.bn, JSON.stringify(p.specs),
        ]
      );
    }
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

module.exports = { pool, migrate, seed, shipping: catalog.shipping };
