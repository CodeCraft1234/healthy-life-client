'use client'
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';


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

const OurProduct = () => {
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('all');
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://shokher-bazar.vercel.app/products');
                setProducts(response.data);
            } catch (error) {
                console.error('Error fetching the products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        const existingProduct = cart.find(item => item.id === product.id);
        if (existingProduct) {
            setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
        setIsModalOpen(true);
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter(product => product.id !== productId));
    };

    const filteredProducts = activeTab === 'all' ? products : products.filter(product => product.category === activeTab);

    const calculateSubtotal = () => {
        return cart.reduce((total, product) => total + parseFloat(product.price.replace('৳', '')) * product.quantity, 0);
    };

    const handleFavourite = (product) => {
        const cartItem = { id: product.id, title: product.title, price: product.price, short: product.short, image: product.image, _id: product._id };
        let cart = localStorage.getItem("shokherfavourite");

        if (!cart) {
            cart = [];
        } else {
            try {
                cart = JSON.parse(cart);
            } catch (error) {
                console.error("Error parsing cart from localStorage:", error);
                cart = [];
            }
        }

        if (!Array.isArray(cart)) {
            cart = [];
        }

        cart.push(cartItem);
        localStorage.setItem("shokherfavourite", JSON.stringify(cart));
        router.push("/myFavourite");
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="relative group">
                                <Link href={`/productDetails/${product._id || product.id}`}>
                                    <img className="w-full h-48 object-cover transition duration-500 ease-in-out transform hover:scale-110" src={product.image} alt={product.title} />
                                </Link>
                                <button onClick={() => handleFavourite(product)} className="absolute top-2 right-2 bg-gray-100 text-gray-800 p-2 rounded-full hover:bg-yellow-500 hover:text-white transition-all duration-300">
                                    <i className="fas fa-heart"></i>
                                </button>
                            </div>
                            <div className="p-4">
                                <h3 className="text-xl font-semibold mb-2 hover:text-yellow-500 transition-all duration-300">{product.title}</h3>
                                <p className="text-gray-600 mb-4">{truncateText(product.description, 100)}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-yellow-500 font-bold">{product.price}</span>
                                    <button onClick={() => addToCart(product)} className="bg-yellow-500 text-black font-bold py-2 px-4 rounded-full hover:text-white transition-all duration-300 flex items-center">
                                        <i className="fas fa-shopping-cart mr-2"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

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
                                            <img className="w-16 h-16 rounded-full object-cover mr-4" src={item.image} alt={item.title} />
                                        </Link>
                                        <div className="flex-grow">
                                            <Link href={`/productDetails/${item._id || item._id}`} className="flex flex-col h-full">
                                                <button className="font-semibold">{item.title}</button>
                                            </Link>
                                            <p className="text-gray-600">{item.price}</p>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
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

export default OurProduct;
