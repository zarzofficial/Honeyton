import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { useEffect } from 'react';

function ScrollHandler() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/cart') {
      setTimeout(() => {
        const el = document.getElementById('cart-title');
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'auto' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return null;
}

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';

import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import OrderConfirmed from './pages/OrderConfirmed';
import ContactUs from './pages/ContactUs';
import LegalPolicies from './pages/LegalPolicies';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Account from './pages/Account';

function App() {
  return (
    <Router>
      <ScrollHandler />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:catalog/:productId" element={<ProductDetails />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/account" element={<Account />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/payment" element={<Payment />} />
          <Route
            path="/checkout/payment/order-confirmed"
            element={<OrderConfirmed />}
          />
          <Route
            path="/payment"
            element={<Navigate replace to="/checkout/payment" />}
          />
          <Route
            path="/order-confirmed"
            element={<Navigate replace to="/checkout/payment/order-confirmed" />}
          />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/legal-policies" element={<LegalPolicies />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
