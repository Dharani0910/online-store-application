import React from 'react';

function Cart({ cart }) {
  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <h4>{item.name}</h4>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Cart;