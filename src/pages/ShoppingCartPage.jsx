// src/pages/ShoppingCartPage.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItemToCart, decreaseItemQuantity, removeItemFromCart } from '../redux/cartSlice';
import './ShoppingCartPage.css';

function ShoppingCartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  // Calculate the total cost
  const totalCost = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleIncrease = (item) => {
    dispatch(addItemToCart(item));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseItemQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeItemFromCart(id));
  };

  const handleCheckout = () => {
    alert('Checkout feature is coming soon!');
  };

  return (
    <div className="shopping-cart-page">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn-shopping">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items-container">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => handleDecrease(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item)}>+</button>
                </div>
                <button onClick={() => handleRemove(item.id)} className="cart-item-delete">🗑️</button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Cart Summary</h3>
            <p>Total Plants: {totalQuantity}</p>
            <p>Total Cost: ${totalCost.toFixed(2)}</p>
            <button onClick={handleCheckout} className="btn-checkout">Checkout</button>
            <Link to="/products" className="btn-shopping">Continue Shopping</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default ShoppingCartPage;