import React from "react";
import { ShoppingBag } from "lucide-react";
export default function ProductCard({ item }) {
    console.log(item);
  return (
    <div>
        <div className="product" >
          <div className="add-to-card">
            <button>
              <ShoppingBag size={20} />
            </button>
          </div>
          <div className="pdt-image">
            <img src={item.img} alt="product-image" />
          </div>
          <div className="info">
            <h3 className="pdt-name">
              {item.name} <br /> <span>{item.subname}</span>
            </h3>
            <h6 className="pdt-price">
              Rs. <br /> <span>{item.price}</span>
            </h6>
          </div>
        </div>

    </div>
  );
}
