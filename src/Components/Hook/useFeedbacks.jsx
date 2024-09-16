'use client'
import { useState, useEffect, useCallback } from 'react';
import useAxiosPublic from './useAxiosPublic'; // Ensure the import path is correct

const useFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);  // Initialize feedbacks as an array
  const [loading, setLoading] = useState(false);   // Loading state
  const [error, setError] = useState(null);        // Error state
  const AxiosPublic = useAxiosPublic();            // Get Axios instance

  // Function to fetch feedbacks
  const fetchFeedbacks = useCallback(async () => {
    setLoading(true);
    setError(null);  // Reset error on fetch start

    try {
      const res = await AxiosPublic('/feedbacks');  // Make the API call
      setFeedbacks(res.data);                       // Set feedback data
    } catch (err) {
      setError(err.message || 'Error fetching feedbacks');  // Handle error
    } finally {
      setLoading(false);  // End loading state
    }
  }, [AxiosPublic]);

  useEffect(() => {
    fetchFeedbacks(); // Fetch feedbacks when the hook is first used
  }, [fetchFeedbacks]);

  return [feedbacks, fetchFeedbacks, loading, error]; // Ensure an array is returned
};

export default useFeedbacks;
