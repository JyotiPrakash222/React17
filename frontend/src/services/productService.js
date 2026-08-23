// const API_URL = "http://localhost:5001/api/products";

// export const getProcucts = async () => {
//     const response = await fetch(API_URL);
//     if (response.ok) {
//         throw new Error('Failed to fetch products');
//     }

//     return response.json();
// }


//====================================================================

// Backend API ka base URL.
// Yahi URL frontend se backend server ko request bhejne ke liye use hoga.

const API_URL = "http://localhost:5001/api/products";

// API se saare products fetch karne ke liye function.
// async use kar rahe hain kyunki API response aane mein time lag sakta hai.
export const getProducts = async () => {

    // fetch() backend API ko GET request bhejega.
    // Yahan hum specifically /api/products endpoint ko call kar rahe hain.
    const response = await fetch(API_URL);


    // response.ok true hota hai jab HTTP response successful ho
    // jaise 200, 201 etc.
    //
    // Agar response successful NAHI hai, tab error throw karna hai.
    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }


    // Backend se aaya JSON data JavaScript object/array mein convert hoga.
    // Example:
    // [
    //   {
    //      id: 1,
    //      name: "TANA",
    //      price: 5000,
    //      rating: 4.5
    //   }
    // ]
    return response.json();
};