import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import ProductSection from './components/ProductSection';
import PromoBanner from './components/PromoBanner';
import VideoBanner from './components/VideoBanner';
import ProductDetail from './components/ProductDetail';
import FeaturesSection from './components/FeaturesSection';
import Newsletter from './components/Newsletter';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CartDrawer from './components/CartDrawer';
import CollectionPage from './components/CollectionPage';
import { products } from './data';
import './App.css';

const bestSellers = products.slice(0, 4);
const topSellers = products.slice(0, 4); 
const ourClothings = products.slice(0, 4);

const Home = () => (
  <>
    <HeroCarousel />
    <main>
      <ProductSection 
        title="Best Sellers" 
        subtitle="BECAUSE EVERYONE LOVES THEM!" 
        id="best-seller" 
        products={bestSellers} 
        viewMoreLink="/collections/best-sellers"
      />
      <PromoBanner />
      <ProductSection 
        title="Top Sellers" 
        subtitle="TRENDING STYLES YOU CAN'T MISS" 
        id="top-seller" 
        products={topSellers} 
        viewMoreLink="/collections/top-sellers"
      />
      <VideoBanner />
      <ProductSection 
        title="Our Clothings" 
        subtitle="HANDPICKED ELEGANCE JUST FOR YOU" 
        id="our-clothings" 
        products={ourClothings} 
        viewMoreLink="/collections/our-clothings"
      />
      <FeaturesSection />
      <Testimonials />
      <Newsletter />
    </main>
  </>
);

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, size, quantity) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item => item.id === product.id && item.selectedSize === size
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        return [...prevItems, { ...product, selectedSize: size, quantity }];
      }
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, size, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prevItems => 
      prevItems.map(item => 
        (item.id === id && item.selectedSize === size) 
          ? { ...item, quantity: newQuantity } 
          : item
      )
    );
  };

  const removeFromCart = (id, size) => {
    setCartItems(prevItems => 
      prevItems.filter(item => !(item.id === id && item.selectedSize === size))
    );
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar 
          cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
          onCartClick={() => setIsCartOpen(true)} 
        />
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeItem={removeFromCart}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/product/:id" 
            element={<ProductDetail addToCart={addToCart} />} 
          />
          <Route path="/collections/:category" element={<CollectionPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
