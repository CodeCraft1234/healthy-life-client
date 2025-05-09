'use client'

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaSearch, FaCalendarAlt, FaTags, FaFolderOpen } from "react-icons/fa";

const Blog = () => {
    const router = useRouter();

    const handleReadMore = (id) => {
        router.push(`/news/${id}`);
    };

    const blogPosts = [
        {
            id: 1,
            title: "করিয়ানদের উজ্জ্বল ত্বকের আসল রহস্য...",
            description: "This is a description of the first blog post.",
            date: "January 1, 2024",
            image: "https://i.ibb.co/cYt11nf/remove-freckles-using-elovera-500x330.webp",
            link: "/blog/first-post"
        },
        {
            id: 2,
            title: "প্রাকৃতিক উপায়ে এলোভেরা দিয়ে...",
            description: "This is a description of the second blog post.",
            date: "February 2, 2024",
            image: "https://i.ibb.co/cYt11nf/remove-freckles-using-elovera-500x330.webp",
            link: "/blog/second-post"
        },
        {
            id: 3,
            title: "অতিরিক্ত গরমে ঘরে বসে পেতে ফর্সা...",
            description: "This is a description of the third blog post.",
            date: "March 3, 2024",
            image: "https://i.ibb.co/cYt11nf/remove-freckles-using-elovera-500x330.webp",
            link: "/blog/third-post"
        }
        // Add more blog posts here
    ];

    return (
        <div className="container lg:max-w-7xl mx-auto p-5">
            <h1 className="text-4xl text-center text-gray-800 font-bold mb-12">Our Blog</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Sidebar */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaSearch className="text-primary" />
                            Search
                        </h2>
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Search articles..." 
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                            <FaSearch className="absolute left-3 top-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaFolderOpen className="text-primary" />
                            Categories
                        </h2>
                        <ul className="space-y-3">
                            {["চুলের যত্ন", "ত্বকের যত্ন", "মাজুফল", "লিপবাম"].map((category, index) => (
                                <li key={index}>
                                    <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 hover:text-primary">
                                        {category}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-6">
                    <div className="grid gap-8">
                        {blogPosts.map((news, index) => (
                            <article key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative h-56 sm:h-64">
                                
                                     <Image
                                        className="object-cover h-48 w-full" // Ensures the image covers the area without stretching
                                        src={news.image} 
                                        alt={news.title}
                                        layout="fill" // Fills the parent container
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center text-sm text-gray-500 mb-3">
                                        <FaCalendarAlt className="mr-2" />
                                        {news.date}
                                    </div>
                                    <h2 className="text-2xl font-bold mb-3 text-gray-800">{news.title}</h2>
                                    <p className="text-gray-600 mb-4">{news.description}</p>
                                    <button
                                        onClick={() => handleReadMore(news.id)}
                                        className="inline-flex items-center text-primary font-medium hover:text-primary-dark transition-colors"
                                    >
                                        Read More
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaTags className="text-primary" />
                            Popular Tags
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {["Skincare", "Haircare", "Beauty", "Tips"].map((tag, index) => (
                                <button
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-primary hover:text-white transition-colors"
                                >
                                    #{tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <FaCalendarAlt className="text-primary" />
                            Archives
                        </h2>
                        <ul className="space-y-3">
                            {["July 2024", "June 2024", "May 2024", "April 2024"].map((month, index) => (
                                <li key={index}>
                                    <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 hover:text-primary">
                                        {month}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;