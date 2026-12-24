// Product management for the admin panel: /api/admin/products
const express = require('express');

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const isWhole = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
const isImage = v => typeof v === 'string' && /^https:\/\/\S+$/.test(v) && v.length <= 500;

// Checks the fields that were sent. `all` also requires the ones a new product cannot do without.
function readProduct(body, categories, all) {
  const has = key => all || body[key] !== undefined;
  const out = {};
  if (has('name')) {
    out.name = text(body.name, 120);
    if (!out.name) return { error: 'Give the product a name' };
  }
  if (has('brand')) {
    out.brand = text(body.brand, 60);
    if (!out.brand) return { error: 'Give the product a brand' };
  }
  if (has('category')) {
    if (!categories.includes(body.category)) return { error: 'Choose one of the categories' };
    out.category = body.category;
  }
  if (has('price')) {
    if (!isWhole(body.price, 1, 10000000)) return { error: 'The price must be a whole number of taka' };
    out.price = body.price;
  }
  if (has('stock')) {
    if (!isWhole(body.stock, 0, 100000)) return { error: 'The stock must be a whole number, 0 or more' };
    out.stock = body.stock;
  }
  if (body.oldPrice !== undefined) {
    if (body.oldPrice !== null && !isWhole(body.oldPrice, 1, 10000000)) {
      return { error: 'The old price must be a whole number of taka, or empty' };
    }
    out.old_price = body.oldPrice;
  }
  if (has('images')) {
    if (!Array.isArray(body.images) || !body.images.length || body.images.length > 8 || !body.images.every(isImage)) {
      return { error: 'Add 1 to 8 picture links that start with https://' };
    }
    out.images = JSON.stringify(body.images);
  }
  if (body.description !== undefined) {
    out.description_en = text(body.description?.en, 2000);
    out.description_bn = text(body.description?.bn, 2000);
  }
  if (body.featured !== undefined) out.featured = body.featured === true;
  if (body.hidden !== undefined) out.hidden = body.hidden === true;
  return { fields: out };
}

module.exports = function adminProducts({ pool, productOut, wrap }) {
  const router = express.Router();
  const adminOut = r => ({ ...productOut(r), hidden: r.hidden });
  const categoryNames = async () => (await pool.query('SELECT slug FROM categories')).rows.map(r => r.slug);

  router.get('/', wrap(async (_req, res) => {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY id DESC');
    res.json(rows.map(adminOut));
  }));

  router.post('/', wrap(async (req, res) => {
    const { fields, error } = readProduct(req.body || {}, await categoryNames(), true);
    if (error) return res.status(400).json({ error });
    const names = Object.keys(fields);
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('LOCK TABLE products IN SHARE ROW EXCLUSIVE MODE');
      // Ids below 1000 belong to the products that ship with the code
      const next = await client.query('SELECT greatest(1000, coalesce(max(id), 0) + 1)::int AS id FROM products');
      const { rows } = await client.query(
        `INSERT INTO products (id, edited_at, ${names.join(', ')})
         VALUES ($1, now(), ${names.map((_, i) => `$${i + 2}`).join(', ')}) RETURNING *`,
        [next.rows[0].id, ...Object.values(fields)]
      );
      await client.query('COMMIT');
      res.status(201).json(adminOut(rows[0]));
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  }));

  router.put('/:id', wrap(async (req, res) => {
    const { fields, error } = readProduct(req.body || {}, await categoryNames(), false);
    if (error) return res.status(400).json({ error });
    const names = Object.keys(fields);
    if (!names.length) return res.status(400).json({ error: 'Nothing to change' });
    // Stock is never taken from the catalogue file, so a stock change alone does not count as an edit
    const editedAt = names.some(n => n !== 'stock') ? 'now()' : 'edited_at';
    const { rows } = await pool.query(
      `UPDATE products SET edited_at = ${editedAt}, ${names.map((n, i) => `${n} = $${i + 2}`).join(', ')}
       WHERE id = $1 RETURNING *`,
      [Number(req.params.id) || 0, ...Object.values(fields)]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Product not found' });
    res.json(adminOut(rows[0]));
  }));

  return router;
};
