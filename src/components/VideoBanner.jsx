import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import sareeAd from '../assets/saree_ad.mp4';
import '../style/VideoBanner.css';

const VideoBanner = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const mainVideoRef = useRef(null);
  const bgVideoRef = useRef(null);

  const handlePlay = () => {
    if (mainVideoRef.current && bgVideoRef.current) {
      if (isPlaying) {
        mainVideoRef.current.pause();
        bgVideoRef.current.pause();
      } else {
        mainVideoRef.current.play();
        bgVideoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="video-banner-container">
      <div className="video-wrapper">
        {/* Blurred Background for Cinematic Effect */}
        <div className="video-background">
            <video 
                ref={bgVideoRef}
                src={sareeAd} 
                loop 
                muted 
                playsInline
            />
        </div>

        {/* Main Video */}
        <video 
          ref={mainVideoRef}
          className="cinematic-video"
          loop 
          muted 
          playsInline
          src={sareeAd}
          onClick={handlePlay}
        >
          Your browser does not support the video tag.
        </video>
        
        <div className={`video-overlay ${isPlaying ? 'playing' : ''}`}>
          <motion.div 
            className="video-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3>The Art of Weaving</h3>
            <p>Experience the tradition, elegance, and craftsmanship in every thread.</p>
            <button className="play-btn" onClick={handlePlay}>
              <Play fill="white" size={20} /> WATCH FILM
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default VideoBanner;
