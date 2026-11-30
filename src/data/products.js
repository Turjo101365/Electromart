const img = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  { slug: 'smartphones', name: 'Smartphones', icon: 'fa-mobile-screen-button', image: img('1511707171634-5f897ff02aa9', 600) },
  { slug: 'laptops', name: 'Laptops', icon: 'fa-laptop', image: img('1496181133206-80ce9b88a853', 600) },
  { slug: 'audio', name: 'Audio', icon: 'fa-headphones', image: img('1505740420928-5e560c06d30e', 600) },
  { slug: 'wearables', name: 'Smartwatches', icon: 'fa-clock', image: img('1579586337278-3befd40fd17a', 600) },
  { slug: 'tv', name: 'TV & Display', icon: 'fa-tv', image: img('1593359677879-a4bb92f829d1', 600) },
  { slug: 'cameras', name: 'Cameras', icon: 'fa-camera', image: img('1516035069371-29a1b244cc32', 600) },
  { slug: 'gaming', name: 'Gaming', icon: 'fa-gamepad', image: img('1606813907291-d86efa9b94db', 600) },
  { slug: 'accessories', name: 'Accessories', icon: 'fa-keyboard', image: img('1587829741301-dc798b83add3', 600) },
];

export const products = [
  {
    id: 1, name: 'iPhone 15 Pro', brand: 'Apple', category: 'smartphones',
    price: 154999, oldPrice: 164999, rating: 4.9, reviews: 312, stock: 14,
    badge: 'New', featured: true,
    images: [img('1592750475338-74b7b21085ab'), img('1511707171634-5f897ff02aa9')],
    description: 'Titanium design, the A17 Pro chip and a pro camera system with a 48MP main sensor. The fastest iPhone yet, built to last.',
    specs: { Display: '6.1" Super Retina XDR', Chip: 'A17 Pro', Storage: '256 GB', Camera: '48MP + 12MP + 12MP', Battery: 'Up to 23 hrs video' },
  },
  {
    id: 2, name: 'Samsung Galaxy S23 Ultra', brand: 'Samsung', category: 'smartphones',
    price: 129999, oldPrice: 144999, rating: 4.8, reviews: 254, stock: 9,
    badge: 'Sale', featured: true,
    images: [img('1610945415295-d9bbf067e59c'), img('1511707171634-5f897ff02aa9')],
    description: 'A 200MP camera, built-in S Pen and Snapdragon 8 Gen 2 for Galaxy. Night photography like never before.',
    specs: { Display: '6.8" Dynamic AMOLED 2X', Chip: 'Snapdragon 8 Gen 2', Storage: '256 GB', Camera: '200MP quad camera', Battery: '5000 mAh' },
  },
  {
    id: 3, name: 'Xiaomi 13T Pro', brand: 'Xiaomi', category: 'smartphones',
    price: 64999, oldPrice: 72999, rating: 4.6, reviews: 141, stock: 22,
    images: [img('1609091839311-d5365f9ff1c5'), img('1610945415295-d9bbf067e59c')],
    description: 'Leica optics, 144Hz display and 120W HyperCharge. Flagship power at a smart price.',
    specs: { Display: '6.67" AMOLED 144Hz', Chip: 'Dimensity 9200+', Storage: '512 GB', Camera: '50MP Leica triple', Battery: '5000 mAh, 120W' },
  },
  {
    id: 4, name: 'MacBook Air M2', brand: 'Apple', category: 'laptops',
    price: 139999, oldPrice: 149999, rating: 4.9, reviews: 198, stock: 7,
    badge: 'Best Seller', featured: true,
    images: [img('1517336714731-489689fd1ca8'), img('1496181133206-80ce9b88a853')],
    description: 'Strikingly thin and fast with the M2 chip, a 13.6" Liquid Retina display and up to 18 hours of battery life.',
    specs: { Display: '13.6" Liquid Retina', Chip: 'Apple M2 8-core', Memory: '8 GB unified', Storage: '256 GB SSD', Weight: '1.24 kg' },
  },
  {
    id: 5, name: 'Dell XPS 13 Plus', brand: 'Dell', category: 'laptops',
    price: 164999, rating: 4.7, reviews: 86, stock: 5,
    images: [img('1593642632823-8f785ba67e45'), img('1588872657578-7efd1f1555ed')],
    description: 'A premium ultrabook with an edge-to-edge keyboard, haptic touchpad and stunning OLED display.',
    specs: { Display: '13.4" 3.5K OLED', CPU: 'Intel Core i7-1360P', Memory: '16 GB LPDDR5', Storage: '512 GB SSD', Weight: '1.26 kg' },
  },
  {
    id: 6, name: 'Razer Blade 15', brand: 'Razer', category: 'laptops',
    price: 289999, oldPrice: 309999, rating: 4.7, reviews: 64, stock: 3,
    badge: 'Hot',
    images: [img('1525547719571-a2d4ac8945e2'), img('1593642632823-8f785ba67e45')],
    description: 'The ultimate gaming laptop: RTX 4070 graphics, a 240Hz QHD display and a precision-milled aluminium unibody.',
    specs: { Display: '15.6" QHD 240Hz', CPU: 'Intel Core i7-13800H', GPU: 'RTX 4070 8GB', Memory: '16 GB DDR5', Storage: '1 TB SSD' },
  },
  {
    id: 7, name: 'Sony WH-1000XM5', brand: 'Sony', category: 'audio',
    price: 42999, oldPrice: 49999, rating: 4.8, reviews: 421, stock: 30,
    badge: 'Sale', featured: true,
    images: [img('1546435770-a3e426bf472b'), img('1505740420928-5e560c06d30e')],
    description: 'Industry-leading noise cancellation, 30-hour battery and crystal-clear calls in a featherweight design.',
    specs: { Type: 'Over-ear, wireless', ANC: 'Yes, 8 microphones', Battery: '30 hrs', Charging: 'USB-C, 3 min = 3 hrs', Weight: '250 g' },
  },
  {
    id: 8, name: 'AirPods Pro (2nd Gen)', brand: 'Apple', category: 'audio',
    price: 29999, oldPrice: 32999, rating: 4.8, reviews: 512, stock: 40,
    featured: true,
    images: [img('1600294037681-c80b4cb5b434'), img('1606220588913-b3aacb4d2f46')],
    description: 'Up to 2x more Active Noise Cancellation, Adaptive Transparency and personalised Spatial Audio.',
    specs: { Type: 'In-ear, true wireless', Chip: 'Apple H2', ANC: 'Yes', Battery: '6 hrs (30 with case)', Rating: 'IP54' },
  },
  {
    id: 9, name: 'JBL Flip 6 Speaker', brand: 'JBL', category: 'audio',
    price: 13499, oldPrice: 15999, rating: 4.7, reviews: 233, stock: 55,
    images: [img('1608043152269-423dbba4e7e1')],
    description: 'Bold JBL Original Pro Sound, IP67 waterproof and dustproof, with 12 hours of playtime.',
    specs: { Output: '30 W', Battery: '12 hrs', Waterproof: 'IP67', Connectivity: 'Bluetooth 5.1', Weight: '550 g' },
  },
  {
    id: 10, name: 'Apple Watch Series 9', brand: 'Apple', category: 'wearables',
    price: 49999, rating: 4.8, reviews: 176, stock: 18,
    badge: 'New', featured: true,
    images: [img('1579586337278-3befd40fd17a'), img('1523275335684-37898b6baf30')],
    description: 'A brighter display, the new double-tap gesture and advanced health features powered by the S9 chip.',
    specs: { Case: '45 mm aluminium', Chip: 'S9 SiP', Display: 'Always-On Retina', Battery: '18 hrs', Water: 'WR50' },
  },
  {
    id: 11, name: 'Galaxy Watch 6 Classic', brand: 'Samsung', category: 'wearables',
    price: 39999, oldPrice: 44999, rating: 4.6, reviews: 98, stock: 12,
    images: [img('1523275335684-37898b6baf30'), img('1579586337278-3befd40fd17a')],
    description: 'The iconic rotating bezel returns, with sleep coaching, body composition and a sapphire crystal display.',
    specs: { Case: '47 mm stainless steel', Display: '1.5" Super AMOLED', Battery: '425 mAh', OS: 'Wear OS 4', Water: '5ATM + IP68' },
  },
  {
    id: 12, name: 'LG OLED evo 55"', brand: 'LG', category: 'tv',
    price: 189999, oldPrice: 219999, rating: 4.9, reviews: 72, stock: 6,
    badge: 'Sale', featured: true,
    images: [img('1593359677879-a4bb92f829d1'), img('1461151304267-38535e780c79')],
    description: 'Self-lit pixels for perfect blacks, the α9 AI processor and Dolby Vision IQ for a cinematic experience at home.',
    specs: { Size: '55 inch', Panel: 'OLED evo 4K', Refresh: '120 Hz', HDR: 'Dolby Vision, HDR10', Smart: 'webOS 23' },
  },
  {
    id: 13, name: 'Samsung QLED 65" Q80C', brand: 'Samsung', category: 'tv',
    price: 159999, rating: 4.7, reviews: 51, stock: 8,
    images: [img('1461151304267-38535e780c79'), img('1593359677879-a4bb92f829d1')],
    description: 'Quantum Dot colour with Direct Full Array backlighting and Object Tracking Sound for big-screen impact.',
    specs: { Size: '65 inch', Panel: 'QLED 4K', Refresh: '120 Hz', HDR: 'Quantum HDR+', Smart: 'Tizen OS' },
  },
  {
    id: 14, name: 'Canon EOS R10', brand: 'Canon', category: 'cameras',
    price: 109999, oldPrice: 119999, rating: 4.7, reviews: 67, stock: 10,
    images: [img('1516035069371-29a1b244cc32'), img('1572569511254-d8f925fe2cbb')],
    description: 'A compact mirrorless camera with 24.2MP APS-C sensor, 15fps shooting and 4K60 video.',
    specs: { Sensor: '24.2MP APS-C', Video: '4K 60p', AF: 'Dual Pixel CMOS AF II', Burst: '15 fps mech.', Weight: '429 g' },
  },
  {
    id: 15, name: 'Instax Mini Evo', brand: 'Fujifilm', category: 'cameras',
    price: 21999, rating: 4.5, reviews: 88, stock: 25,
    badge: 'Trending',
    images: [img('1526170375885-4d8ecf77b99f')],
    description: 'A hybrid instant camera with 100 creative effects — shoot, choose, then print your favourites instantly.',
    specs: { Film: 'Instax Mini', Effects: '10 lens x 10 film', Screen: '3.0" LCD', Storage: 'microSD', Battery: '100 prints' },
  },
  {
    id: 16, name: 'PlayStation 5 Slim', brand: 'Sony', category: 'gaming',
    price: 64999, oldPrice: 69999, rating: 4.9, reviews: 389, stock: 15,
    badge: 'Hot', featured: true,
    images: [img('1606813907291-d86efa9b94db'), img('1612287230202-1ff1d85d1bdf')],
    description: 'Lightning-fast loading with an ultra-high-speed SSD, haptic feedback and adaptive triggers.',
    specs: { Storage: '1 TB SSD', Output: '4K up to 120 fps', 'Ray Tracing': 'Yes', Drive: 'Ultra HD Blu-ray', Controller: 'DualSense' },
  },
  {
    id: 17, name: 'Xbox Series X', brand: 'Microsoft', category: 'gaming',
    price: 62999, rating: 4.8, reviews: 211, stock: 11,
    images: [img('1621259182978-fbf93132d53d'), img('1612287230202-1ff1d85d1bdf')],
    description: 'The fastest, most powerful Xbox ever with 12 teraflops of processing power and true 4K gaming.',
    specs: { Storage: '1 TB SSD', Output: '4K up to 120 fps', GPU: '12 TFLOPS', Drive: '4K Blu-ray', 'Game Pass': 'Ready' },
  },
  {
    id: 18, name: 'Nintendo Switch OLED', brand: 'Nintendo', category: 'gaming',
    price: 39999, oldPrice: 42999, rating: 4.8, reviews: 276, stock: 20,
    images: [img('1578303512597-81e6cc155b3e')],
    description: 'A vibrant 7-inch OLED screen, wide adjustable stand and 64 GB storage — play at home or on the go.',
    specs: { Screen: '7" OLED', Storage: '64 GB', Modes: 'TV / Tabletop / Handheld', Battery: '4.5 – 9 hrs', Audio: 'Enhanced' },
  },
  {
    id: 19, name: 'Logitech MX Master 3S', brand: 'Logitech', category: 'accessories',
    price: 11999, rating: 4.9, reviews: 342, stock: 48,
    badge: 'Best Seller',
    images: [img('1527864550417-7fd91fc51a46')],
    description: 'An iconic performance mouse with 8K DPI tracking on any surface, including glass, and quiet clicks.',
    specs: { Sensor: '8000 DPI', Buttons: '7', Battery: '70 days', Connectivity: 'Bluetooth + Bolt', Charging: 'USB-C' },
  },
  {
    id: 20, name: 'Wireless Mechanical Keyboard', brand: 'Keychron', category: 'accessories',
    price: 9499, oldPrice: 10999, rating: 4.7, reviews: 158, stock: 33,
    images: [img('1587829741301-dc798b83add3')],
    description: 'Hot-swappable switches, RGB backlight and Mac/Windows layouts in a compact 75% layout.',
    specs: { Layout: '75%', Switches: 'Gateron Brown', Backlight: 'RGB', Connectivity: 'Bluetooth 5.1 + USB-C', Battery: '4000 mAh' },
  },
  {
    id: 21, name: 'iPad Air M1', brand: 'Apple', category: 'accessories',
    price: 74999, oldPrice: 79999, rating: 4.8, reviews: 143, stock: 9,
    images: [img('1544244015-0df4b3ffc6b0')],
    description: 'Serious performance in a thin and light design with the M1 chip and 10.9-inch Liquid Retina display.',
    specs: { Display: '10.9" Liquid Retina', Chip: 'Apple M1', Storage: '64 GB', Camera: '12MP Ultra Wide front', Pencil: '2nd gen support' },
  },
  {
    id: 22, name: 'Wireless Gaming Controller', brand: 'Microsoft', category: 'gaming',
    price: 6999, rating: 4.6, reviews: 119, stock: 60,
    images: [img('1612287230202-1ff1d85d1bdf')],
    description: 'Textured grip, hybrid D-pad and a share button. Works with Xbox, PC and mobile.',
    specs: { Connectivity: 'Xbox Wireless + Bluetooth', Battery: 'AA (40 hrs)', Port: 'USB-C', Jack: '3.5 mm', Compatible: 'Xbox, PC, Android, iOS' },
  },
  {
    id: 23, name: 'Studio Monitor Headphones', brand: 'Audio-Technica', category: 'audio',
    price: 15999, rating: 4.6, reviews: 92, stock: 17,
    images: [img('1583394838336-acd977736f90'), img('1484704849700-f032a568e944')],
    description: 'Critically acclaimed studio sound, exceptional clarity and deep, accurate bass for mixing and listening.',
    specs: { Type: 'Over-ear, wired', Driver: '45 mm', Response: '15 – 28,000 Hz', Cable: 'Detachable', Weight: '285 g' },
  },
  {
    id: 24, name: 'iMac 24" M3', brand: 'Apple', category: 'laptops',
    price: 179999, rating: 4.8, reviews: 58, stock: 4,
    badge: 'New',
    images: [img('1585792180666-f7347c490ee2')],
    description: 'A strikingly thin all-in-one with the M3 chip, a 4.5K Retina display and a 1080p FaceTime HD camera.',
    specs: { Display: '24" 4.5K Retina', Chip: 'Apple M3', Memory: '8 GB unified', Storage: '256 GB SSD', Audio: 'Six-speaker system' },
  },
];

export const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'LG', 'Canon', 'Microsoft', 'Logitech', 'JBL', 'Razer', 'Xiaomi', 'Nintendo'];

export const heroImage = img('1468495244123-6c6c332eeece', 1400);
export const aboutImage = img('1519389950473-47ba0277781c', 1200);
export const dealImage = img('1498049794561-7780e7231661', 1200);

export const formatPrice = n => `৳${Number(n).toLocaleString('en-IN')}`;

export const discountPercent = p =>
  p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

export const getProduct = id => products.find(p => p.id === Number(id));

export const getCategory = slug => categories.find(c => c.slug === slug);
