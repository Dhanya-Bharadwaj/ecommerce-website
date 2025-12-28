import React from 'react';
import { Truck, Award, Tag, Smile } from 'lucide-react';
import { motion } from 'framer-motion';
import '../style/FeaturesSection.css';

const features = [
  {
    icon: <Truck size={40} />,
    title: "Free Shipping",
    description: "On orders over ₹999"
  },
  {
    icon: <Award size={40} />,
    title: "Best Quality",
    description: "High quality & durable products"
  },
  {
    icon: <Tag size={40} />,
    title: "Affordable Prices",
    description: "Lowest prices guaranteed"
  },
  {
    icon: <Smile size={40} />,
    title: "Happy Customers",
    description: "10K+ Happy customers"
  }
];

const FeaturesSection = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        {features.map((feature, index) => (
          <motion.div 
            key={index} 
            className="feature-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5 }}
          >
            <div className="feature-icon">
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
