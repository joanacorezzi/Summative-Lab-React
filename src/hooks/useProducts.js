import { useState, useEffect } from "react";

//custom hook to fetch all products from the backend
function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //fetch products when the hook is first used
    fetch("http://localhost:3001/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data); //save products
        setLoading(false); 
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
        setLoading(false); //stop loading even if there is an error
      });
  }, []); //empty array to run once

  return { products, loading };
}

export default useProducts;
