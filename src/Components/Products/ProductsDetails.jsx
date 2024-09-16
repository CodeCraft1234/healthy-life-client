'use client';

import { useState, useEffect } from 'react'; // Import useState and useEffect from React
import { FaPhoneAlt } from "react-icons/fa";

const ProductDetails = ({ params }) => {
    const { productId } = params;

    const [product, setProduct] = useState(null); // State to store product data
    const [selectedImage, setSelectedImage] = useState(null); // State to store selected image
    const [error, setError] = useState(null); // State to store errors

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://shokher-bazar.vercel.app/products/${productId}`, { cache: 'no-store' });
                if (!res.ok) {
                    throw new Error('Failed to fetch product data');
                }
                const productData = await res.json();
                setProduct(productData);
                setSelectedImage(productData.image); // Set the main image as the default selected image
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProduct();
    }, [productId]);

    if (error) {
        return <p>Error: {error}</p>;
    }

    if (!product) {
        return <p>Loading...</p>;
    }

    const { image, discount, subImages, price, brand, short, title, _id } = product;

    // Handle adding product to the cart (dummy function for now)
    const handleCart = (id, title, price, short, image) => {
        console.log(`Added ${title} to the cart!`);
    };

    return (
        <div className="mt-44">
            <div className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-7">
                    {/* Left side with thumbnails */}
                    <div className="grid grid-cols-4 md:grid-cols-4 order-2 lg:order-1 md:order-2 sm:grid-cols-2 lg:grid-cols-1 lg:col-span-1">
                        {subImages?.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`Thumbnail ${index + 1}`}
                                className="cursor-pointer lg:h-28 h-24 md:h-36 md:mx-auto md:w-44 w-full rounded-lg sm:w-48 border-2 border-gray-300 hover:border-blue-500"
                                onClick={() => setSelectedImage(img)} // Change selected image on thumbnail click
                            />
                        ))}
                    </div>

                    {/* Right side with selected image */}
                    <div className="lg:col-span-3 order-1 lg:order-2 md:order-1 sm:col-span-2 items-center">
                        <img
                            src={selectedImage}
                            alt="Selected"
                            className="w-full h-72 rounded-lg md:h-[450px] lg:h-[500px] border-2 bg-gray-500 border-gray-300"
                        />
                    </div>

                    {/* Product details */}
                    <div className="lg:col-span-3 order-3 lg:order-3 md:order-3 sm:col-span-2">
                        <div className="p-4">
                            <h2 className="font-bold text-black text-lg mb-2">{title}</h2>
                            <p><span className="font-bold">Description:</span> {short}</p>
                            <div className="flex py-5 justify-start gap-5">
                                <h1>Brand: <span className="text-blue-500 font-bold">{brand}</span></h1>
                                <h1>Sold by: <span className="text-blue-500 font-bold">{brand} Official</span></h1>
                            </div>
                            <div className="flex border-t border-b border-gray-400 py-5 justify-start gap-9 items-center">
                                <p className="font-bold text-3xl text-red-500">৳ {price}</p>
                                <p className="line-through text-2xl text-gray-500">৳ {parseFloat(price) + (price * discount / 100)}</p>
                                {discount > 0 && (
                                    <div className="p-1 bg-red-500 text-white rounded-lg">New</div>
                                )}
                            </div>
                            <div className="flex py-5 justify-start gap-9">
                                <button
                                    onClick={() => handleCart(_id, title, price, short, image)}
                                    className="bg-[#FF7701] text-white font-bold py-2 px-4 rounded-md shadow-md w-1/2"
                                >
                                    <span className="mr-2">&#128722;</span> অর্ডার করুন
                                </button>
                                <button
                                    onClick={() => handleCart(_id, title, price, short, image)}
                                    className="bg-[#FF7701] text-white font-bold py-2 px-4 rounded-md shadow-md w-1/2"
                                >
                                    Buy now
                                </button>
                            </div>
                            <div className="py-3">
                                <button className="bg-[#FF7701] text-white font-bold py-2 px-4 rounded-md shadow-md w-full">
                                    <FaPhoneAlt className="inline-block mr-2" /> কল করতে ক্লিক করুন
                                </button>
                            </div>

                            <div className="text-left">
                                <p className="text-green-500 font-bold">অগ্রিম মূল্য পরিশোধে ৫% ডিসকাউন্ট</p>
                                <p className="text-blue-500">ঢাকায় সিটির ডেলিভারি খরচ (১-২ দিন) - 60TK</p>
                                <p className="text-blue-500">ঢাকার বাইরে থেকে হলে ডেলিভারি খরচ (২-৪ দিন) - 100TK</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* /////////////////////////////////////////////////////////////////// */}
        </div>
    );
};

export default ProductDetails;
