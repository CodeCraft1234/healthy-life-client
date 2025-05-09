'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Import Image from next/image
import ProductCard from './Shared/ProductsCard';
import useCategory from './Hook/useCategory';
import useProducts from './Hook/useProduct';
import { FaSpinner } from 'react-icons/fa';

const Product = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [cart, setCart] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const  [products]  = useProducts();

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter(product => product.id !== productId));
    };

    const filteredProducts = activeTab === 'All' ? products : products.filter(product => product.category === activeTab);

    const calculateSubtotal = () => {
        return cart.reduce((total, product) => total + parseFloat(product.price.replace('৳', '')) * product.quantity, 0);
    };

    const [category] = useCategory()

    return (
        <div className="container lg:max-w-7xl mx-auto p-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-black font-bold mb-6 text-center">Our Beauty Products</h2>


            
            {/* Category Buttons */}
            <div className="grid lg:grid-cols-6  gap-3 grid-cols-3 justify-center items-center mb-6">
          
                {category?.map(category => (
                    <button
                        key={category._id}
                        onClick={() => setActiveTab(category.categoryName)}
                        className={`px-4 py-2 mx-2 rounded-full ${activeTab === category.categoryName ? 'bg-yellow-500 text-black font-bold' : 'bg-gray-200 text-black font-bold'} transition-colors duration-300 text-xs sm:text-sm md:text-base`}
                    >
                        {category.categoryName}
                    </button>
                ))}
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="flex justify-center items-center ">
              <FaSpinner className="text-red-500 text-4xl animate-spin" />
            </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    {filteredProducts?.map(product => (
                        <ProductCard key={product._id} item={product}></ProductCard>
                    ))}
                </div>
            )}

            {/* Modal for Cart */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
                    <div className="bg-white text-black rounded-lg overflow-hidden w-full max-w-md mx-auto">
                        <div className="p-4 flex justify-between items-center border-b">
                            <h3 className="text-xl font-bold">Shopping Cart</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-gray-900">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="p-4">
                            {cart.length === 0 ? (
                                <div className="text-center text-red-500">Your cart is empty</div>
                            ) : (
                                cart.map((item, index) => (
                                    <div key={index} className="flex items-center mb-4">
                                        <Link href={`/productDetails/${item._id || item.id}`} className="flex flex-col h-full">
                                            <Image
                                                className="w-16 h-16 rounded-full object-cover mr-4"
                                                src={item.image}
                                                alt={item.title}
                                                width={64} // Set fixed width
                                                height={64} // Set fixed height
                                            />
                                        </Link>
                                        <div className="flex-grow">
                                            <Link href={`/productDetails/${item._id || item.id}`} className="flex flex-col h-full">
                                                <button className="font-semibold">{item.title}</button>
                                            </Link>
                                            <p className="text-gray-600">{item.price}</p>
                                        </div>
                                        <button onClick={() => removeFromCart(item?.id)} className="text-red-500 hover:text-red-700">
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="p-4 border-t flex justify-between items-center">
                            <span className="font-bold">Subtotal:</span>
                            <span className="text-yellow-500 font-bold">{calculateSubtotal().toFixed(2)}৳</span>
                        </div>
                        <div className="p-4 flex justify-center">
                            <button className="bg-yellow-500 text-white font-bold py-2 px-4 rounded-full hover:bg-yellow-600 transition-all duration-300">
                                Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Product;
