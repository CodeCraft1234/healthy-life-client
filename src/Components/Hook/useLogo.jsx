'use client'
import { useState, useEffect } from "react";
import axios from "axios"; // Optional: Use axios or fetch for API calls

const useLogo = () => {
  const [logo, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define a function to fetch data
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://shokherbazar-server-three.vercel.app/logos");
        setProducts(response.data); // Assuming response.data is the array of products
      } catch (err) {
        setError(err.message || "Error fetching products");
      } finally {
        setLoading(false);
      }
    };

    // Call the function to fetch data
    fetchProducts();
  }, []); // Empty dependency array to run once when the component mounts
  console.log(logo);

  return logo;
};

export default useLogo;
