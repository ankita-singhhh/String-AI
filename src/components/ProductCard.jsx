import React from 'react';

function ProductCard({ name, price, image }) {
  return (
    <div className="bg-white border-2 border-black p-5">
      
     
      <div className="border-2 border-black p-4 mb-4 bg-blue-50 flex items-center justify-center">
        {image && (
          <img
            src={image}
            alt={name}
            className="max-h-40 object-contain"
          />
        )}
      </div>

     
      <div className="text-center">
        <h3 className="text-base font-bold mb-2">{name}</h3>
        <p className="text-base font-bold mb-4">Price ₹{price}</p>
        <button className="px-8 py-2 bg-white border-2 border-black font-bold text-sm hover:bg-gray-100 transition-colors cursor-pointer">
          Buy
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
