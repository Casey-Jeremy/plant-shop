// src/pages/ProductListPage.jsx
import React from 'react';
import { products } from '../productData';
import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from '../redux/cartSlice';
import './ProductListPage.css';

function ProductListPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  const featuredProduct = products[0];
  const gridProducts = products.slice(1, 7); // Show 6 products in grid
  const categories = [...new Set(products.map(p => p.category))];

  const handleAddToCart = (product) => {
    dispatch(addItemToCart(product));
  };
  
  const isItemInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  return (
    <div className="product-list-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-showcase">
          <div className="hero-badge">New Release</div>
          
          <div className="hero-product">
            <img 
              src={featuredProduct.image} 
              alt={featuredProduct.name}
              className="hero-product-image"
            />
            <h2>{featuredProduct.name}</h2>
            <p>{featuredProduct.category}</p>
            <div className="hero-price">${featuredProduct.price.toFixed(2)}</div>
          </div>
          
          <button 
            className="hero-cta"
            onClick={() => handleAddToCart(featuredProduct)}
            disabled={isItemInCart(featuredProduct.id)}
          >
            {isItemInCart(featuredProduct.id) ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>
        
        <div className="product-grid">
          {gridProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      {/* Traditional Category Sections Below */}
      {categories.map(category => (
        <div key={category} className="category-section" style={{padding: '0 2rem', maxWidth: '1400px', margin: '2rem auto'}}>
          <h2 className="category-title">{category}</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
          }}>
            {products
              .filter(product => product.category === category)
              .map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListPage;