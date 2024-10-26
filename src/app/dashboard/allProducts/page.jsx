'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import Image from 'next/image';
import Swal from 'sweetalert2';

const categories = [
    { name: 'All Pack', key: 'all' },
    { name: 'চুলের যত্ন', key: 'চুলের যত্ন' },
    { name: 'ত্বকের যত্ন', key: 'ত্বকের যত্ন' },
    { name: 'মাজুফল', key: 'মাজুফল' },
    { name: 'মুখের যত্ন', key: 'মুখের যত্ন' },
    { name: 'লিপবাম', key: 'লিপবাম' },
];

const truncateText = (text, limit) => {
    if (!text) return ''; 
    return text.length <= limit ? text : text.substring(0, limit) + '...';
};

const AllProduct = () => {
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts(); // Fetch products on initial render
    }, []);

    const fetchProducts = async () => {
        setLoading(true); // Set loading to true before fetching
        try {
            const response = await axios.get('https://shokher-bazar.vercel.app/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching the products:', error);
        } finally {
            setLoading(false); // Set loading to false after fetching
        }
    };

    const filteredProducts = activeTab === 'all' ? products : products.filter(product => product.category === activeTab);

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to delete this Product!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete product",
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`https://shokher-bazar.vercel.app/products/${id}`)
                    .then((res) => {
                        if (res.data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your product has been deleted.",
                                icon: "success",
                            });
                            fetchProducts(); // Refetch products after deletion
                        }
                    })
                    .catch(error => {
                        console.error('Error deleting the product:', error);
                    });
            }
        });
    };

    if (loading) {
        return <div className="text-center mt-20">Loading...</div>;
    }

    return (
        <div className="container mx-auto p-5">
            <h2 className="text-2xl text-black font-bold mb-6 text-center">Our Beauty Products</h2>
            <div className="flex justify-center mb-6">
                {categories.map(category => (
                    <button
                        key={category.key}
                        onClick={() => setActiveTab(category.key)}
                        className={`px-4 py-2 mx-2 rounded-full ${activeTab === category.key ? 'bg-yellow-500 text-black font-bold' : 'bg-gray-200 text-black font-bold'} transition-colors duration-300 text-xs sm:text-sm md:text-base`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
            {filteredProducts.length === 0 ? (
                <div className="text-center text-red-500 text-xl">No data available</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <div
                    key={product?._id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col" // Flexbox for equal height
                  >
                    <div className="relative group">
                      <Link href={`/productDetails/${product?._id || id}`}>
                        <div className="relative w-full h-48">
                          {/* Fixed height for image container */}
                          <Image
                            className="object-cover h-48 w-full"
                            src={product?.image}
                            alt={product?.title}
                          />
                        </div>
                      </Link>
                    </div>
                    <div className="flex-grow p-4 flex flex-col">
                      <h3 className="text-sm font-semibold mb-2 hover:text-yellow-500 transition-all duration-300">
                        {/* Show minimum 10 words */}
                        {product?.title.split(' ').length >= 10
                          ? product?.title
                          : `${product?.title}`}
                      </h3>
                      <p className="text-gray-600 mb-4 flex-grow">
                        {truncateText(product?.description, 100)}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-yellow-500 font-bold">{product?.price}</span>
                      </div>
                      <div className="grid lg:grid-cols-2 gap-1 items-center mt-4">
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="bg-red-500 text-white px-2 py-2 rounded w-full"
                        >
                          Delete
                        </button>
                        <Link href={`/dashboard/updateProducts/${product._id}`}>
                          <button className="bg-blue-500 text-white px-2 py-2 rounded w-full">
                            Update
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              
            )}
        </div>
    );
};

export default AllProduct;
