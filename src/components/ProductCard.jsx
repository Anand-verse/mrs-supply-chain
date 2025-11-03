import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ id, image, title, price, category }) => (
  <Link
    to={`/products/${id}`}
    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
  >
    <img
      src={image}
      alt={title}
      className="w-full h-56 object-contain p-6 transition-transform duration-300 hover:scale-105"
    />
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-500 capitalize">{category}</p>
      <p className="text-blue-600 font-bold mt-2">${price}</p>
    </div>
  </Link>
);

export default ProductCard;
