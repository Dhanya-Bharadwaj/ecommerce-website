import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import '../style/Navbar.css';

const topMessages = [
  "Check out our New Arrivals! ✨",
  "Free Delivery on shopping above ₹2000 🚚",
  "Support: Mon - Sat, 9:00 AM to 6:00 PM 📞",
  "India's Most Trusted Saree Store 🇮🇳",
  "Easy 7-day Returns & Exchange Policy 🔄",
  "Get 10% OFF on your first order! Use Code: WELCOME10 🎁"
];

const Navbar = ({ cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % topMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-container">
          <AnimatePresence mode="wait">
            <motion.span
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="top-bar-message"
            >
              {topMessages[messageIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <h1>Saree<span>Elegant</span></h1>
          </Link>
          
          <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <a href="/#best-seller" onClick={() => setIsMenuOpen(false)}>Best Seller</a>
            <a href="/#top-seller" onClick={() => setIsMenuOpen(false)}>Top Seller</a>
            <a href="/#our-clothings" onClick={() => setIsMenuOpen(false)}>Our Clothings</a>
          </div>

          <div className="navbar-actions">
            <div className="search-bar">
              <input type="text" placeholder="Search sarees..." />
              <Search size={20} />
            </div>
            <User size={24} className="icon" />
            <div className="cart-icon" onClick={onCartClick}>
              <ShoppingCart size={24} className="icon" />
              <span className="cart-count">{cartCount}</span>
            </div>
            <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
