import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingCart, Zap, RotateCcw, Truck, ChevronLeft, Share2, Heart, Tag, MapPin, CheckCircle, Layers, Droplet, Scissors, Ruler } from 'lucide-react';
import { products } from '../data';
import '../style/ProductDetail.css';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Free Size');
  const [pincode, setPincode] = useState('');
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      setProduct(products[0]);
    }
    window.scrollTo(0, 0);
    setActiveImage(0);
  }, [id]);

  const handleAddToCart = () => {
    if (addToCart && product) {
      addToCart(product, selectedSize, quantity);
    }
  };

  if (!product) return <div className="loading">Loading...</div>;

  const originalPrice = Math.round(parseInt(product.price.replace(/,/g, '')) * 1.2);
  const discount = Math.round(((originalPrice - parseInt(product.price.replace(/,/g, ''))) / originalPrice) * 100);

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <motion.div 
      className="product-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link> / <Link to="/#our-clothings">Sarees</Link> / <span>{product.name}</span>
        </div>

        <div className="product-detail-grid">
          {/* Left: Image Gallery */}
          <div className="gallery-section">
            <div className="thumbnail-list">
              {product.images.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                  onMouseEnter={() => setActiveImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index}`} />
                </div>
              ))}
            </div>
            <div className="main-image-container">
              <motion.img 
                key={activeImage}
                src={product.images[activeImage]} 
                alt={product.name}
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="main-image"
              />
              <button className="wishlist-btn"><Heart size={20} /></button>
              <button className="share-btn"><Share2 size={20} /></button>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="product-info-detailed">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="rating-row">
              <div className="stars-badge">
                {product.rating} <Star size={12} fill="white" />
              </div>
              <span className="reviews-text">{product.reviews} Ratings & Reviews</span>
            </div>

            <div className="price-section">
              <span className="current-price">₹{product.price}</span>
              <span className="original-price">₹{originalPrice.toLocaleString()}</span>
              <span className="discount-badge">{discount}% OFF</span>
            </div>
            <p className="tax-text">Inclusive of all taxes</p>

            <div className="offers-section">
              <h4><Tag size={16} /> Available Offers</h4>
              <ul>
                <li><strong>Bank Offer:</strong> 5% Unlimited Cashback on Axis Bank Credit Card</li>
                <li><strong>Special Price:</strong> Get extra 10% off (price inclusive of discount)</li>
                <li><strong>Partner Offer:</strong> Sign up for Flipkart Pay Later and get Flipkart Gift Card worth ₹100*</li>
              </ul>
            </div>

            <div className="delivery-check">
              <div className="input-group">
                <MapPin size={18} className="pin-icon" />
                <input 
                  type="text" 
                  placeholder="Enter Delivery Pincode" 
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                />
                <button className="check-btn">Check</button>
              </div>
              <p className="delivery-info">
                Delivery by <strong>{new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toDateString().slice(0, 10)}</strong> | <span className="free-text">Free</span>
              </p>
            </div>

            <div className="action-buttons-container">
              <div className="quantity-wrapper">
                <span>Qty:</span>
                <select value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))}>
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                <ShoppingCart size={20} /> ADD TO CART
              </button>
              <button className="buy-now-btn">
                <Zap size={20} /> BUY NOW
              </button>
            </div>

            <div className="product-highlights">
              <h3>Product Highlights</h3>
              <ul>
                {product.details.map((detail, index) => (
                  <li key={index}><CheckCircle size={14} className="check-icon" /> {detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="product-tabs-section">
          <div className="tabs-header">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews})
            </button>
          </div>
          <div className="tab-content">
            {activeTab === 'description' && (
              <motion.div 
                className="description-tab"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
                }}
              >
                <motion.div 
                  className="desc-text-wrapper"
                  variants={{ hidden: { y: 10, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                >
                  <p className="desc-text-animated">
                    "{product.description}"
                  </p>
                </motion.div>
                
                <motion.div 
                  className="features-grid-animated"
                  variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                >
                  <div className="feature-card">
                    <div className="icon-box"><Layers size={20} /></div>
                    <div className="feature-info">
                      <span className="f-label">Type</span>
                      <span className="f-value">Kanjeevaram Silk</span>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="icon-box"><Droplet size={20} /></div>
                    <div className="feature-info">
                      <span className="f-label">Fabric Care</span>
                      <span className="f-value">Dry Clean Only</span>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="icon-box"><Scissors size={20} /></div>
                    <div className="feature-info">
                      <span className="f-label">Pattern</span>
                      <span className="f-value">Zari Work</span>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="icon-box"><Ruler size={20} /></div>
                    <div className="feature-info">
                      <span className="f-label">Blouse Piece</span>
                      <span className="f-value">Unstitched Included</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="reviews-tab">
                <div className="review-item">
                  <div className="review-header">
                    <span className="review-badge">5 <Star size={10} fill="white" /></span>
                    <strong>Absolutely beautiful!</strong>
                  </div>
                  <p>The saree is exactly as shown in the picture. The fabric quality is top-notch.</p>
                  <span className="reviewer-name">by Priya S.</span>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <span className="review-badge">4 <Star size={10} fill="white" /></span>
                    <strong>Great value for money</strong>
                  </div>
                  <p>Loved the color and the zari work. Delivery was a bit late but worth the wait.</p>
                  <span className="reviewer-name">by Anjali M.</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products-section">
          <h3>Similar Products You Might Like</h3>
          <div className="related-grid">
            {relatedProducts.map(p => (
              <div key={p.id} className="related-card" onClick={() => navigate(`/product/${p.id}`)}>
                <img src={p.images[0]} alt={p.name} />
                <div className="related-info">
                  <h4>{p.name}</h4>
                  <p>₹{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default ProductDetail;
