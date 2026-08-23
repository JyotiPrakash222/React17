import React, {
  createContext,
  useEffect,
  useState
} from "react";

import { getProducts } from "../services/productService.js";

// Create Context
export const ProductContext = createContext();


// Create Provider
export default function ProductProvider({ children }) {

  // API se aane wale products yahan store honge.
  const [items, setItems] = useState([]);

  // API call chal rahi hai ya nahi.
  const [loading, setLoading] = useState(true);

  // API fail hone par error yahan store hoga.
  const [error, setError] = useState(null);


  // Component load hone par API call automatically chalegi.
useEffect(() => {

  async function fetchProducts() {

    try {

      // API request start hui.
      setLoading(true);

      // Previous error clear kar rahe hain.
      setError(null);


      // Backend API ko call kar rahe hain.
      const data = await getProducts();


      // Practice ke liye 3 seconds ka delay.
      // Isse loading UI clearly visible rahega.
      await new Promise((resolve) => {
        setTimeout(resolve, 3000);
      });


      // 3 seconds ke baad API data ko state mein save kar rahe hain.
      setItems(data);


    } catch (error) {

      // Agar API call fail hui,
      // error state mein message save hoga.
      console.error("Product API Error:", error);

      setError(error.message);


    } finally {

      // Request complete hone ke baad loading false.
      setLoading(false);

    }
  }


  // Component load hone par function execute hoga.
  fetchProducts();

}, []);


  return (

    <ProductContext.Provider
      value={{
        items,
        loading,
        error
      }}
    >

      {children}

    </ProductContext.Provider>

  );
}