'use client'
import Image from 'next/image';
import React from 'react';

//https://i.ibb.co/vYXPNZC/Whats-App-Image-2024-11-20-at-16-48-49-57413c36.jpg//

const products = [
    
    { id: 1, image: 'https://i.ibb.co/tLnT9QL/Whats-App-Image-2024-11-20-at-16-48-46-5ebc8b8a.jpg', title: 'হেয়ারপ্যাক' },
    { id: 2, image: 'https://i.ibb.co/dmkRwfc/Whats-App-Image-2024-11-20-at-16-48-49-1b7a7501.jpg'
        ,title: 'হেয়ার অয়েল'
     },
    
    { id: 3, image: 'https://i.ibb.co/4VBbxc7/Whats-App-Image-2024-11-20-at-16-48-48-69e3e0c8.jpg', title: ' ফেইসপ্যাক' },
    { id: 4, image: 'https://i.ibb.co/KVD05Xq/Whats-App-Image-2024-11-20-at-16-48-47-45be4eeb.jpg', title: 'বডিপ্যাক' },
    { id: 5, image: 'https://i.ibb.co/3v4d2NL/lipbum.jpg', title: 'পিংক লিপবাম' },
    { id: 6, image: 'https://i.ibb.co/sgbFwFb/Whats-App-Image-2024-11-20-at-16-48-46-513aea3a.jpg', title: 'সাদা লিপবাম ' },
    { id: 7, image: 'https://i.ibb.co/M1wDhwd/Whats-App-Image-2024-11-20-at-16-48-49-21df26b8.jpg', title: ' দাঁড়ি গ্রোথ সিরাম ' },
    { id: 8, image: 'https://i.ibb.co/pdRMGJf/eye-cream.jpg', title: 'আই ক্রিম ' },
    { id: 9, image: 'https://i.ibb.co/7QjBY54/face-cream.jpg', title: 'ফেইস ক্রিম ' },
    
    { id: 10, image: 'https://i.ibb.co/NSbWmS4/Whats-App-Image-2024-11-20-at-16-48-50-7470b6d4.jpg', title: 'পাতলা আইব্রু গ্রোথ সিরাম ' },
    { id: 10, image: 'https://i.ibb.co/jZS3Tqy/Whats-App-Image-2025-01-06-at-12-33-57-7472563a.jpg', title: 'পিংক লিপ স্ক্রাব' },
];

const backgroundColors = [
    '#FFFFFF', // light peach
    '#C1E1FF', 
    '#C1E1FF', // light green
    '#C1E1FF', // light blue
    '#C1E1FF',
    '#FFFFFF', // light purple
    '#D9EAD3', // light olive green
];

const Banner = () => {
    return (
        <div className="mt-24  bg-green-600 overflow-hidden  ">
        <div className="mt-0 px-5 grid grid-cols-2 lg:grid-cols-11 gap-5 py-8 lg:py-24 justify-center text-white  container lg:max-w-7xl mx-auto">
 {products.map((product, index) => (
                <div
                    key={product.id}
                    className="m-2 p-2 rounded-full   shadow-lg flex flex-col items-center justify-center"
                    style={{ 
                        width: '150px', 
                        height: '150px', 
                        backgroundColor: backgroundColors[index % backgroundColors.length] 
                    }}
                >
                    <Image
                        src={product.image}
                        alt={product.title}
                        width={130} // Use appropriate width
                        height={130} // Use appropriate height
                        className="md:w-full object-cover md:h-full mt-4 md:mt-14  rounded-full"
                    />
                    <div className="text-center mt-2 md:mt-6 text-xs md:text-base leading-tight hover:text-yellow-300 text-black lg:text-white transition-colors duration-300">
                        {product.title}
                    </div>
                </div>
            ))}
        </div>
        </div>
    );
};

export default Banner;
