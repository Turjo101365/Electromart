import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/products';

const ShopContext = createContext(null);

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

export const FREE_SHIPPING_MIN = 5000;
export const SHIPPING_FEE = 120;

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => load('em_cart', []));
  const [wishlist, setWishlist] = useState(() => load('em_wishlist', []));
  const [user, setUser] = useState(() => load('em_user', null));
  const [orders, setOrders] = useState(() => load('em_orders', []));
  const [toasts, setToasts] = useState([]);

  useEffect(() => save('em_cart', cart), [cart]);
  useEffect(() => save('em_wishlist', wishlist), [wishlist]);
  useEffect(() => save('em_user', user), [user]);
  useEffect(() => save('em_orders', orders), [orders]);

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2800);
  }, []);

  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart(c => {
        const found = c.find(i => i.id === product.id);
        if (found) return c.map(i => (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i));
        return [...c, { id: product.id, qty }];
      });
      notify(`${product.name} added to cart`);
    },
    [notify]
  );

  const updateQty = (id, qty) =>
    setCart(c => (qty <= 0 ? c.filter(i => i.id !== id) : c.map(i => (i.id === id ? { ...i, qty } : i))));

  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));
  const clearCart = () => setCart([]);

  const toggleWishlist = useCallback(
    product => {
      setWishlist(w => {
        if (w.includes(product.id)) {
          notify(`Removed from wishlist`, 'info');
          return w.filter(x => x !== product.id);
        }
        notify(`${product.name} saved to wishlist`);
        return [...w, product.id];
      });
    },
    [notify]
  );

  const cartItems = useMemo(
    () => cart.map(i => ({ ...getProduct(i.id), qty: i.qty })).filter(i => i.id),
    [cart]
  );
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

  const login = (email, name) => {
    const u = { name: name || email.split('@')[0], email, phone: '', address: '', city: 'Dhaka', joined: new Date().toISOString() };
    setUser(prev => (prev && prev.email === email ? prev : u));
  };
  const logout = () => {
    setUser(null);
    notify('You have been signed out', 'info');
  };
  const updateUser = data => setUser(u => ({ ...u, ...data }));

  const placeOrder = details => {
    const order = {
      id: 'EM' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString(),
      items: cartItems.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.images[0] })),
      subtotal,
      shipping,
      total: subtotal + shipping,
      status: 'Processing',
      ...details,
    };
    setOrders(o => [order, ...o]);
    clearCart();
    return order;
  };

  const value = {
    cart, cartItems, cartCount, subtotal, shipping,
    addToCart, updateQty, removeFromCart, clearCart,
    wishlist, toggleWishlist, isWished: id => wishlist.includes(id),
    user, login, logout, updateUser,
    orders, placeOrder,
    toasts, notify,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
