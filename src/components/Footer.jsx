import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../style/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h2 className="footer-logo">Saree<span>Elegant</span></h2>
          <p>Discover the timeless beauty of Indian heritage with our curated collection of exquisite sarees. From traditional weaves to modern designs, we bring elegance to your doorstep.</p>
          <div className="social-links">
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="/#best-seller">Best Sellers</a></li>
            <li><a href="/#top-seller">Top Sellers</a></li>
            <li><a href="/#our-clothings">Our Collection</a></li>
          </ul>
        </div>

        <div className="footer-section categories">
          <h3>Categories</h3>
          <ul>
            <li><a href="#">Kanjeevaram Silk</a></li>
            <li><a href="#">Banarasi Silk</a></li>
            <li><a href="#">Chiffon & Georgette</a></li>
            <li><a href="#">Designer Sarees</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <MapPin size={18} />
            <span>123 Silk Street, Varanasi, India</span>
          </div>
          <div className="contact-item">
            <Phone size={18} />
            <span>+91 98765 43210</span>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <span>support@sareeelegant.com</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 SareeElegant. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
