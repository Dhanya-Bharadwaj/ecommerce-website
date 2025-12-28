import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductSection from './ProductSection';
import { products } from '../data';
import '../style/ProductSection.css'; // Reuse styles

const CollectionPage = () => {
  const { category } = useParams();

  let title = '';
  let subtitle = '';
  let displayProducts = products;

  switch (category) {
    case 'best-sellers':
      title = 'Best Sellers';
      subtitle = 'Our most loved products';
      // In a real app, you'd filter or fetch specific products here
      break;
    case 'top-sellers':
      title = 'Top Sellers';
      subtitle = 'Trending styles this season';
      break;
    case 'our-clothings':
      title = 'Our Clothings';
      subtitle = 'Handpicked elegance for you';
      break;
    default:
      title = 'Collection';
      subtitle = 'Explore our range';
  }

  return (
    <div className="collection-page" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <ProductSection 
        title={title} 
        subtitle={subtitle} 
        products={displayProducts} 
        hideTitle={false}
      />
    </div>
  );
};

export default CollectionPage;
