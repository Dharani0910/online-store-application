import React from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 50000,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 2,
    name: 'Mobile',
    price: 20000,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 3,
    name: 'Headphones',
    price: 3000,
    image: 'https://via.placeholder.com/200'
  }
];

function Home({ addToCart }) {
  return (
    <div className="container">
      <h1>Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;