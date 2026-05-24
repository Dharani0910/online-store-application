import React from 'react';
import Cart from '../components/Cart';

function Checkout({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <Cart cart={cart} />
      <h3>Total: ₹ {total}</h3>

      <button className="checkout-btn">
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Checkout;