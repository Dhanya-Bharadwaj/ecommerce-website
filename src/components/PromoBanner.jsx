import React from 'react';
import { motion } from 'framer-motion';
import '../style/PromoBanner.css';

const PromoBanner = () => {
  return (
    <div className="promo-banner-container">
      <div className="promo-banner">
        <div className="promo-image-section">
           <span className="new-arrival-badge">New Arrival</span>
           <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop" alt="New Arrival Design" />
        </div>
        <div className="promo-content-section">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Select from a diverse range of designs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Personalize the products in endless ways
          </motion.p>
          <motion.button 
            className="shop-now-btn"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            SHOP NOW
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;
