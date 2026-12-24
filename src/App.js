import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/Layout';

import HomePage from './pages/HomePage';
import Product from './pages/Product';
import ProductDetails from './pages/ProductDetails';
import Category from './pages/Category';
import Deals from './pages/Deals';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import TrackOrder from './pages/TrackOrder';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import UserProfilePage from './pages/UserProfilePage';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Policy from './pages/Policy';
import NotFound from './pages/NotFound';

// Loaded only when somebody opens /admin
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Overview = lazy(() => import('./admin/Overview'));
const AdminOrders = lazy(() => import('./admin/Orders'));
const AdminProducts = lazy(() => import('./admin/Products'));
const AdminProductForm = lazy(() => import('./admin/ProductForm'));
const AdminMessages = lazy(() => import('./admin/Messages'));

function App() {
  return (
    <LanguageProvider>
      <ShopProvider>
        <Router>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Overview />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/new" element={<AdminProductForm />} />
              <Route path="products/:id" element={<AdminProductForm />} />
              <Route path="messages" element={<AdminMessages />} />
            </Route>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />

              {/* Shop */}
              <Route path="/products" element={<Product />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/categories" element={<Category />} />
              <Route path="/category" element={<Navigate to="/categories" replace />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success/:id" element={<OrderSuccess />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/track-order" element={<TrackOrder />} />

              {/* Account */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<UserProfilePage />} />

              {/* Company & help */}
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<Policy type="privacy" />} />
              <Route path="/terms" element={<Policy type="terms" />} />
              <Route path="/shipping-returns" element={<Policy type="shipping" />} />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          </Suspense>
        </Router>
      </ShopProvider>
    </LanguageProvider>
  );
}

export default App;
