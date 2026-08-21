import { useContext } from "react";
import ProductCard from "./ProductCard";
import React, { ProductContext } from "../context/ProductContext.jsx";

function BestSellers() {
  // Access product data from context
  const { items } = useContext(ProductContext);

  return (
    <div>
      <div className="best-sellers custom-section">
        <h2 className="section-title">
          OUR
          <span>BEST-SELLERS</span>
        </h2>

        <div className="products-wrapper">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default BestSellers;
