import React from "react";
import ProductCard from "./ProductCard";
import "../PriductList.css";

const ProductList = ({ products }) => {
  return (
    <div className="product-list">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          title={product.title}
          price={product.price}
          freeShipping={product.freeShipping}
        />
      ))}
    </div>
  );
};

export default ProductList;