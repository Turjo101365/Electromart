import catalog from './catalog.json';

export const photo = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Bundled copy of the catalogue: shown instantly and used if the API is unreachable.
export const bundledCatalog = {
  shipping: catalog.shipping,
  categories: catalog.categories.map(c => ({ slug: c.slug, name: c.name, icon: c.icon, image: photo(c.photo, 600) })),
  products: catalog.products.map(({ photos, ...p }) => ({ ...p, images: photos.map(id => photo(id)) })),
};

export const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'LG', 'Canon', 'Microsoft', 'Logitech', 'JBL', 'Razer', 'Xiaomi', 'Nintendo'];

export const heroSlides = [
  { key: 1, image: photo('1592750475338-74b7b21085ab', 1600), link: '/products?category=smartphones' },
  { key: 2, image: photo('1517336714731-489689fd1ca8', 1600), link: '/products?category=laptops' },
  { key: 3, image: photo('1606813907291-d86efa9b94db', 1600), link: '/products?category=gaming' },
];
export const aboutImage = photo('1519389950473-47ba0277781c', 1200);
export const dealImage = photo('1498049794561-7780e7231661', 1200);

export const discountPercent = p => (p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0);

export const WHATSAPP = 'https://wa.me/8801700000700';
