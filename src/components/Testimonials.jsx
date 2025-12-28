import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import '../style/Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Buvaneswari Veeraiah",
    rating: 5,
    text: "Excellent!! I’m extremely happy with my purchase! The quality is excellent, the measurements are perfectly accurate, and every product looks just as expected.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FyZWV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 2,
    name: "Soumya's RangaRiti",
    rating: 5,
    text: "Very nice quality and well packed. Love the parcel from SareeElegant. Quality is awesome and their packaging also best.",
    image: "https://images.unsplash.com/photo-1583391733958-e023765f350a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNhcmVlfGVufDB8fDB8fHww"
  },
  {
    id: 3,
    name: "Randeep Bamrah",
    rating: 5,
    text: "Hi, I have ordered quite a few things from your site and I have received the parcel a few days back and I loved it all. The sarees are so good.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FyZWV8ZW58MHx8MHx8fDA%3D"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let customers speak for us
        </motion.h2>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <motion.div 
              key={item.id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="testimonial-image">
                <img src={item.image} alt="Product" />
              </div>
              <div className="testimonial-content">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < item.rating ? "#d4a373" : "none"} 
                      color="#d4a373" 
                    />
                  ))}
                </div>
                <p className="testimonial-text">"{item.text}"</p>
                <h4 className="customer-name">{item.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
