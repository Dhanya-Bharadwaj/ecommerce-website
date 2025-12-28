import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import '../style/Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <motion.div 
          className="newsletter-content"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Join Our Exclusive Club</h2>
          <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
          
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>
              Subscribe <Send size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
