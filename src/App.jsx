import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollection from './components/FeaturedCollection';
import Footer from './components/Footer';

import Gallery from './components/Gallery';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import Shop from './components/Shop';
import CartDrawer from './components/CartDrawer';
import About from './components/About';
import Checkout from './components/Checkout';
import CustomOrder from './components/CustomOrder';
import { CartProvider } from './context/CartContext';

// Simple fallback component in case imports fail
const Fallback = () => <div className="p-10 text-center">Loading...</div>;

function App() {
  const isControlPage = window.location.pathname.startsWith('/admin') || window.location.pathname === '/login' || window.location.pathname === '/checkout';

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-bg-off-white text-accent-deep-brown font-poppins smooth-scroll flex flex-col">
          <CartDrawer />
          {!isControlPage && <Navbar />}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={
                <>
                  <Hero />
                  <FeaturedCollection />
                </>
              } />
              <Route path="/shop" element={<Shop />} />
              <Route path="/custom" element={<CustomOrder />} />
              <Route path="/about" element={<About />} />
              <Route path="/gallery" element={<Gallery />} />

              {/* Checkout & Payment */}
              <Route path="/checkout" element={<Checkout />} />

              {/* Admin Routes */}
              <Route path="/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>
          {!isControlPage && <Footer />}
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
