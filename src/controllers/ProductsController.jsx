import React, { useEffect, useState } from "react";
import { fetchProducts } from "../models/productService.js";
import ProductCard from "../components/ProductCard.jsx";

const ProductsController = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <section className="py-16 px-4 md:px-12 bg-gray-50">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Products</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
};

export default ProductsController;
