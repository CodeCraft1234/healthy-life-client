'use client'
import { useState, useEffect } from "react";
import axios from "axios"; // Optional: Use axios or fetch for API calls

const useProduct = () => {
  const [product, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://shokherbazar-server-three.vercel.app/pixel");
        setProducts(response.data); // Assuming response.data is the array of products
      } catch (err) {
        setError(err.message || "Error fetching products");
      } finally {
        setLoading(false);
      }
    };

    // Call the function to fetch data
    fetchProducts();
  }, []); 


  return product;
};

export default useProduct;
