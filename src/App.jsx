import React, { useState } from 'react';
import ProductCard from './components/ProductCard';


function App() {
  const products = [
    { name: "Laptop", category: "Electronics", price: 55000, image: "images/laptop.avif" },
    { name: "Shirt", category: "Clothing", price: 999, image: "images/shirt.jpg" },
    { name: "Rice Bag", category: "Grocery", price: 799, image: "images/rice-bag.webp" },
    { name: "Mouse", category: "Electronics", price: 25000, image: "images/mouse.jpg" },
    { name: "Jeans", category: "Clothing", price: 1499, image: "images/jeans.jpg" },
    { name: "Maggie", category: "Grocery", price: 599, image: "images/maggie.webp" }
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-500 text-white p-5 mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-normal">STRING AI INDIA - Product UI Example</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5">
        {/* Category Filter */}
        <div className="bg-white border-2 border-black p-5 inline-block mb-8">
          <label className="font-bold mr-3">Category: </label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border-2 border-black px-4 py-2 bg-white cursor-pointer text-base"
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Grocery">Grocery</option>
          </select>
        </div>

        {/* Product Count */}
        <p className="mb-4 text-gray-700">
          Showing <span className="font-bold">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={index}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;