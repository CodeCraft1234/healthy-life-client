'use client';
import React from 'react';
import { useRouter } from 'next/navigation'; // Import Next.js router
import Image from 'next/image'; // Import Image from next/image

const newsData = [
    {
        id: 1,
        title: "সিক্রেট ব্রাইটেনিং বডিপ্যাক ২২০ গ্রাম : ৪৫০ টাকা",
        date: "June 23, 2024",
        author: "ShokherBazar",
        category: "বডিপ্যাক",
        image: "https://i.ibb.co/GvkZHHb/Whats-App-Image-2024-12-13-at-12-40-53-AM.jpg",
    },
    {
        id: 2,
        title: "সিক্রেট গ্রোথ হেয়ার অয়েল ১০০ মি.লি : ২৫০ টাকা ",
        date: "May 7, 2024",
        author: "ShokherBazar",
        category: "হেয়ার অয়েল",
        image: "https://i.ibb.co/mqfhWqt/Whats-App-Image-2024-12-12-at-11-27-17-PM.jpg",
    },
    {
        id: 3,
        title: "সিক্রেট প্রোটিন হেয়ারপ্যাক ২২০ গ্রাম : ৪৫০ টাকা",
        date: "May 2, 2024",
        author: "ShokherBazar",
        category: "হেয়ারপ্যাক",
        image: "https://i.ibb.co/GtsD7HK/Whats-App-Image-2024-12-12-at-11-18-06-PM.jpg",
    },
    {
        id: 4,
        title: "সিক্রেট পিংক লিপবাম ২৫০ টাকা",
        date: "April 18, 2024",
        author: "ShokherBazar",
        category: "লিপবাম",
        image: "https://i.ibb.co/zmgNYDy/Whats-App-Image-2024-12-12-at-11-52-56-PM.jpg",
    },
    {
        id: 5,
        title: "সিক্রেট ব্রাইটেনিং ফেইসপ্যাক ২২০ গ্রাম : ৪৫০ টাকা",
        date: "March 30, 2024",
        author: "ShokherBazar",
        category: "ফেইসপ্যাক",
        image: "https://i.ibb.co/RDwrPdb/Whats-App-Image-2024-12-12-at-11-49-34-PM.jpg",
    },
    {
        id: 6,
        title: "ত্বসিক্রেট গ্রোথ সিরাম ৪৫০ টাকা",
        date: "February 25, 2024",
        author: "ShokherBazar",
        category: "গ্রোথ সিরাম",
        image: "https://i.ibb.co/wS9cBf4/Whats-App-Image-2024-12-12-at-11-56-18-PM.jpg",
    },
];

const LatestNews = () => {
    const router = useRouter(); // Use Next.js's useRouter

    const handleReadMore = (id) => {
        router.push(`/news/${id}`); // Navigate to the news detail page
    };

    return (
        <div className="container lg:max-w-7xl mx-auto p-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">Latest News</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {newsData.map((news) => (
                    <div
                        key={news.id}
                        className="bg-white rounded-lg overflow-hidden shadow-lg transform transition-all duration-500 hover:shadow-xl hover:scale-105 flex flex-col"
                    >
                        {/* Image */}
                        <Image
                            src={news.image}
                            alt={news.title}
                            className="object-cover transition duration-500 ease-in-out transform hover:scale-110"
                            width={400} // Set width to a fixed value that suits your design
                            height={250} // Fixed height
                            layout="responsive" // Ensures the image maintains aspect ratio
                        />
                        {/* Content */}
                        <div className="p-4 sm:p-6 flex flex-col flex-grow">
                            <p className="text-gray-500 text-xs sm:text-sm mb-2">{news.category} / {news.date} / By {news.author}</p>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 hover:text-yellow-500 transition duration-300">
                                {news.title}
                            </h3>
                            {/* Spacer to push button to the bottom */}
                            <div className="flex-grow"></div>
                            {/* <button
                                onClick={() => handleReadMore(news.id)}
                                className="mt-4 px-4 sm:px-6 py-2 bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-600 transition duration-300 focus:outline-none self-end"
                            >
                                Read More
                            </button> */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestNews;
