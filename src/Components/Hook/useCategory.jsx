'use client'
import { useState, useEffect } from "react";
import axios from "axios"; // Optional: Use axios or fetch for API calls

const useCategory = () => {
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://shokher-bazar.vercel.app/category");
        setCategory(response.data); // Assuming response.data is the array of products
      } catch (err) {
        setError(err.message || "Error fetching products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); 
  console.log(category);

  return category;
};

export default useCategory;
