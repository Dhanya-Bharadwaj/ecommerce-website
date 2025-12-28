import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../style/ProductSection.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        scale: 1.02,
        rotateY: 5,
        rotateX: 5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
      }}
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ 
        cursor: 'pointer',
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="product-image" style={{ transform: 'translateZ(20px)' }}>
        <img src={product.images ? product.images[0] : product.image} alt={product.name} />
        <div className="product-overlay">
          <div className="view-details-btn">View Details</div>
        </div>
        <div className="sale-badge">Sale</div>
      </div>
      <div className="product-info" style={{ transform: 'translateZ(30px)' }}>
        <h3>{product.name}</h3>
        <div className="price-container">
          <span className="original-price">₹{Math.round(product.price * 1.2).toLocaleString()}</span>
          <span className="product-price">₹{product.price.toLocaleString()}</span>
        </div>
      </div>
    </motion.div>
  );
};

const ProductSection = ({ title, subtitle, id, products, hideTitle, viewMoreLink }) => {
  const navigate = useNavigate();

  return (
    <section className="product-section" id={id}>
      <div className="container">
        {!hideTitle && (
          <div className="section-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h2>
            {subtitle && (
              <motion.p 
                className="section-subtitle"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {viewMoreLink && (
          <div className="view-more-container" style={{ textAlign: 'center', marginTop: '40px' }}>
            <motion.button
              className="view-more-btn"
              onClick={() => navigate(viewMoreLink)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View More
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
