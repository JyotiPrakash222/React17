import React, { createContext } from "react";


import {items} from "../data/product.js";
// Create context
export const ProductContext = createContext();

// Create provider
export default function ProductProvider({ children }) {



  return (
    <ProductContext.Provider value={{ items }}>
      {children}
    </ProductContext.Provider>
  );
}