// React se useContext import kar rahe hain.
// useContext ke through hum ProductContext ka data access karenge.
import React, { useContext } from "react";

// ProductCard ek single product ko display karega.
import ProductCard from "./ProductCard";

// ProductContext se products, loading aur error state access karenge.
import { ProductContext } from "../context/ProductContext.jsx";


function BestSellers() {

  // Context se products, loading aur error le rahe hain.
  //
  // items   -> API se aaye products
  // loading -> API request chal rahi hai ya nahi
  // error   -> API request fail hui hai ya nahi
  const {
    items,
    loading,
    error
  } = useContext(ProductContext);


  // Agar API request abhi chal rahi hai,
  // to products show karne ke bajaye loading message show hoga.
  if (loading) {

    return (
      <div className="best-sellers custom-section">

        <h2 className="section-title">
          OUR
          <span>BEST-SELLERS</span>
        </h2>

        {/* API response ka wait kar rahe hain */}
        <p>Loading products...</p>

      </div>
    );
  }


  // Agar API call fail ho gayi,
  // to user ko error message show karenge.
  if (error) {

    return (
      <div className="best-sellers custom-section">

        <h2 className="section-title">
          OUR
          <span>BEST-SELLERS</span>
        </h2>

        {/* Context se received error message */}
        <p>{error}</p>

      </div>
    );
  }


  // Agar loading complete hai aur koi error nahi hai,
  // to actual products/cards display honge.
  return (
    <div className="best-sellers custom-section">

      <h2 className="section-title">
        OUR
        <span>BEST-SELLERS</span>
      </h2>


      {/* Products ko grid/wrapper ke andar display kar rahe hain */}
      <div className="products-wrapper">

        {/* 
          items ek array hai jo backend API se aaya hai.
          map() har product ke liye ek ProductCard banayega.
        */}
        {items.map((item) => (

          <ProductCard
            // React ko har card ki unique identity dene ke liye key.
            key={item.id}

            // Current product ka complete data ProductCard ko pass kar rahe hain.
            item={item}
          />

        ))}

      </div>

    </div>
  );
}


export default BestSellers;