'use client';
import React from 'react';
import { useRouter } from 'next/navigation'; // Import Next.js router
import Image from 'next/image'; // Import Image from next/image

const newsData = [
    {
        id: 1,
        title: "করিয়ানদের উজ্জ্বল ত্বকের আসল রহস্য – প্রাকৃতিক ফেইস প্যাক?",
        date: "June 23, 2024",
        author: "Paikarighor FSIT",
        category: "ফেইসপ্যাক",
        image: "https://i.ibb.co/syVHrgK/1000x565.jpg",
    },
    {
        id: 2,
        title: "প্রাকৃতিক উপায়ে এলোভেরা দিয়ে মুখের মেছতা দূর করার ১০০% কার্যকরী উপায়",
        date: "May 7, 2024",
        author: "Paikarighor FSIT",
        category: "ফেইসপ্যাক",
        image: "https://i.ibb.co/gFsMMpS/paikarighar-6-scaled.jpg",
    },
    {
        id: 3,
        title: "অতিরিক্ত গরমে ঘরে বসে ফর্সা করার বডি লোশন। ১০০% ন্যাচারাল",
        date: "May 2, 2024",
        author: "Paikarighor FSIT",
        category: "ফেইসপ্যাক",
        image: "https://i.ibb.co/DGHsW4m/paikarighar-8-scaled.jpg",
    },
    {
        id: 4,
        title: "মুখের বলিরেখা দূর করার জন্য ৫টি কার্যকরী প্রাকৃতিক টিপস",
        date: "April 18, 2024",
        author: "Paikarighor FSIT",
        category: "ত্বকের যত্ন",
        image: "https://i.ibb.co/d2FbCjY/maxresdefault.jpg",
    },
    {
        id: 5,
        title: "ত্বক উজ্জ্বল করার ৩টি প্রাকৃতিক ঘরোয়া উপায়",
        date: "March 30, 2024",
        author: "Paikarighor FSIT",
        category: "ত্বকের যত্ন",
        image: "https://i.ibb.co/ZLDzTFY/1714815164-bg3.jpg",
    },
    {
        id: 6,
        title: "ত্বকের ময়লা দূর করার ১০০% কার্যকরী ঘরোয়া স্ক্রাব",
        date: "February 25, 2024",
        author: "Paikarighor FSIT",
        category: "ত্বকের যত্ন",
        image: "https://i.ibb.co/8z5qr3T/face-3-20231112145117.jpg",
    },
];

const LatestNews = () => {
    const router = useRouter(); // Use Next.js's useRouter

    const handleReadMore = (id) => {
        router.push(`/news/${id}`); // Navigate to the news detail page
    };

    return (
        <div className="mx-4 sm:mx-8 md:mx-20 lg:mx-28 mt-8 mb-12">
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
                            <button
                                onClick={() => handleReadMore(news.id)}
                                className="mt-4 px-4 sm:px-6 py-2 bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-600 transition duration-300 focus:outline-none self-end"
                            >
                                Read More
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestNews;
