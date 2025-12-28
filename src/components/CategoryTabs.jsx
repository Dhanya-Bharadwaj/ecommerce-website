import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductSection from './ProductSection';
import '../style/CategoryTabs.css';

const CategoryTabs = ({ categories }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="category-tabs-section">
      <div className="container">
        <div className="tabs-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Explore our exquisite collections.
          </motion.h2>
        </div>

        <div className="tabs-container">
          <div className="tabs-list">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`tab-item ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="tab-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <ProductSection 
                title={categories[activeTab].title} 
                products={categories[activeTab].products} 
                hideTitle={true}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CategoryTabs;
