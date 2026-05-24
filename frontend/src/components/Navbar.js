import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>Online Store</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/checkout">Cart ({cartCount})</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;