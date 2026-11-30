import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { bundledCatalog } from '../data/products';
import { useLang } from '../i18n/LanguageContext';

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
    if (value === null || value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

export function ShopProvider({ children }) {
  const { t } = useLang();
  const [catalog, setCatalog] = useState(bundledCatalog);
  const [cart, setCart] = useState(() => load('em_cart', []));
  const [wishlist, setWishlist] = useState(() => load('em_wishlist', []));
  const [token, setToken] = useState(() => load('em_token', null));
  const [user, setUser] = useState(() => load('em_user', null));
  const [orders, setOrders] = useState([]);
  // Orders placed in this browser (guests included), kept so the success page can show them.
  const [recentOrders, setRecentOrders] = useState(() => load('em_recent_orders', []));
  const [toasts, setToasts] = useState([]);

  useEffect(() => save('em_cart', cart), [cart]);
  useEffect(() => save('em_wishlist', wishlist), [wishlist]);
  useEffect(() => save('em_token', token), [token]);
  useEffect(() => save('em_user', user), [user]);
  useEffect(() => save('em_recent_orders', recentOrders.slice(0, 10)), [recentOrders]);

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(ts => [...ts, { id, message, type }]);
    setTimeout(() => setToasts(ts => ts.filter(x => x.id !== id)), 3000);
  }, []);

  // Live catalogue (prices, stock) from the API.
  useEffect(() => {
    api('/catalog')
      .then(setCatalog)
      .catch(() => {
        /* keep the bundled catalogue */
      });
  }, []);

  const loadOrders = useCallback(() => {
    if (!token) return setOrders([]);
    api('/orders/mine', { token })
      .then(setOrders)
      .catch(e => {
        if (e.status === 401) {
          setToken(null);
          setUser(null);
        }
      });
  }, [token]);

  useEffect(() => {
    loadOrders();
    if (token) api('/auth/me', { token }).then(setUser).catch(() => {});
  }, [token, loadOrders]);

  const { products, categories, shipping: rules } = catalog;
  const getProduct = useCallback(id => products.find(p => p.id === Number(id)), [products]);
  const getCategory = useCallback(slug => categories.find(c => c.slug === slug), [categories]);

  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart(c => {
        const found = c.find(i => i.id === product.id);
        if (found) return c.map(i => (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i));
        return [...c, { id: product.id, qty }];
      });
      notify(t('toast.added', { name: product.name }));
    },
    [notify, t]
  );

  const updateQty = (id, qty) =>
    setCart(c => (qty <= 0 ? c.filter(i => i.id !== id) : c.map(i => (i.id === id ? { ...i, qty } : i))));
  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));

  const toggleWishlist = useCallback(
    product => {
      setWishlist(w => {
        if (w.includes(product.id)) {
          notify(t('toast.wishRemoved'), 'info');
          return w.filter(x => x !== product.id);
        }
        notify(t('toast.wishAdded', { name: product.name }));
        return [...w, product.id];
      });
    },
    [notify, t]
  );

  const cartItems = useMemo(
    () => cart.map(i => ({ ...getProduct(i.id), qty: i.qty })).filter(i => i.id),
    [cart, getProduct]
  );
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);
  const shippingFor = area =>
    subtotal === 0 || subtotal >= rules.freeOver ? 0 : area === 'inside' ? rules.insideDhaka : rules.outsideDhaka;

  const startSession = ({ token: tk, user: u }) => {
    setToken(tk);
    setUser(u);
  };
  const login = async (email, password) => startSession(await api('/auth/login', { method: 'POST', body: { email, password } }));
  const signup = async (name, email, password) =>
    startSession(await api('/auth/signup', { method: 'POST', body: { name, email, password } }));
  const logout = () => {
    setToken(null);
    setUser(null);
    notify(t('toast.signedOut'), 'info');
  };
  const updateUser = async data => setUser(await api('/auth/me', { method: 'PUT', body: data, token }));
  const changePassword = (current, next) => api('/auth/password', { method: 'PUT', body: { current, next }, token });

  const placeOrder = async ({ customer, payment }) => {
    const order = await api('/orders', {
      method: 'POST',
      token,
      body: { items: cart, customer, payment },
    });
    setRecentOrders(o => [order, ...o]);
    setCart([]);
    loadOrders();
    api('/catalog').then(setCatalog).catch(() => {});
    return order;
  };

  const value = {
    products, categories, rules, getProduct, getCategory,
    cartItems, cartCount, subtotal, shippingFor,
    addToCart, updateQty, removeFromCart,
    wishlist, toggleWishlist, isWished: id => wishlist.includes(id),
    user, token, login, signup, logout, updateUser, changePassword,
    orders, recentOrders, placeOrder,
    toasts, notify,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
