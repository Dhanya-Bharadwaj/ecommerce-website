import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../style/HeroCarousel.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1920&auto=format&fit=crop',
    title: "India's Most Trusted Saree Store!",
    subtitle: 'Affordable Luxury & Timeless Elegance'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1920&auto=format&fit=crop',
    title: 'Handcrafted Banarasi',
    subtitle: 'The heritage of Indian craftsmanship'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1920&auto=format&fit=crop',
    title: 'Modern Chiffon Collection',
    subtitle: 'Lightweight grace for the modern woman'
  }
];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 1
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 1
  })
};

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-carousel">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="slide"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${slides[currentIndex].image})` }}
        >
          <div className="slide-content">
            <motion.div
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.h2
                style={{ transform: 'translateZ(50px)' }}
              >
                {slides[currentIndex].title}
              </motion.h2>
              <motion.p
                style={{ transform: 'translateZ(30px)' }}
              >
                {slides[currentIndex].subtitle}
              </motion.p>
              <motion.button
                className="shop-now-btn"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 10px 20px rgba(212, 163, 115, 0.4)",
                  translateZ: "40px"
                }}
                whileTap={{ scale: 0.9 }}
              >
                Shop Now
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button className="carousel-control prev" onClick={prevSlide}>
        <ChevronLeft size={32} />
      </button>
      <button className="carousel-control next" onClick={nextSlide}>
        <ChevronRight size={32} />
      </button>

      <div className="carousel-dots">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
