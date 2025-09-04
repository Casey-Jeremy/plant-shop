// src/components/ProductCard.jsx
import React from 'react';
import './ProductCard.css';
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from '../redux/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  // Check if the item is already in the cart to disable the button
  const cartItems = useSelector(state => state.cart.items);
  const isItemInCart = cartItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    // Dispatch the action with the product as the payload
    dispatch(addItemToCart(product));
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button 
        onClick={handleAddToCart} 
        className="add-to-cart-btn"
        disabled={isItemInCart}
      >
        {isItemInCart ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default ProductCard;