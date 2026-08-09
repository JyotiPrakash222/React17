import React from "react";
import s1 from "../assets/images/s1.webp";
import s2 from "../assets/images/s2.webp";
import ProductCard from "./ProductCard";
function BestSellers() {
  const items = [
    {
      id: 1,
      img: s1,
      name: "TANA",
      subname: "All Black",
      price: 5000,
    },
    {
      id: 2,
      img: s2,
      name: "OBA",
      subname: "TRIGIS",
      price: 5000,
    },
  ];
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
