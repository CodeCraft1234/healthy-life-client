'use client'
import React, { useEffect, useState } from 'react';
import AlwaysOrganic from '@/Components/LandingPage/AlwaysOrganic';
import Banner from '@/Components/LandingPage/Banner';
import ClientReview from '@/Components/LandingPage/ClientReview';
import Guarantee from '@/Components/LandingPage/Guarantee';
import LatestNews from '@/Components/LandingPage/LatestNews';
import OrganicProduct from '@/Components/LandingPage/OrganicProducts';
import Services from '@/Components/LandingPage/Services';
import MetaPixel from '@/Components/metaPixel';
import Product from '@/Components/Product';
import '@fortawesome/fontawesome-free/css/all.min.css'; // Import Font Awesome CSS
import useNumbers from '@/Components/Hook/useNumber';

const FloatingButtons = () => {
    const logo = useNumbers();
    const [latestLogo, setLatestLogo] = useState(null);
    useEffect(() => {
      if (logo && logo.length > 0) {
        const sortedLogo = [...logo].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        const latest = sortedLogo[0];
        setLatestLogo(latest);
      }
    }, [logo]);

    return (
        <div className="fixed bottom-4 right-4 flex flex-col space-y-3">
            {/* WhatsApp Button */}
            <a
                href="https://wa.me/8801834828538" // WhatsApp link with your phone number
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition duration-300 flex items-center justify-center"
                aria-label="WhatsApp"
            >
                <i className="fab fa-whatsapp text-xl"></i> {/* Font Awesome WhatsApp icon */}
            </a>

            {/* Messenger Button */}
            <a
                href="https://m.me/your-messenger-id" // Replace with your Messenger ID if needed
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center"
                aria-label="Messenger"
            >
                <i className="fab fa-facebook-messenger text-xl"></i> {/* Font Awesome Messenger icon */}
            </a>

            {/* Call Button */}
            <a
  href={`tel:+88${latestLogo?.facebookID || ""}`} // Fallback to empty string if facebookID is missing
  className="bg-blue-800 text-white p-3 rounded-full shadow-lg hover:bg-blue-900 transition duration-300 flex items-center justify-center"
  aria-label="Call"
>
  <i className="fas fa-phone-alt text-xl"></i> {/* Font Awesome Phone icon */}
</a>

        </div>
    );
};

const HomePage = () => {
    return (
        <div className='min-h-screen'>
            <MetaPixel />
            <Banner></Banner>
            {/* <Services /> */}
            <Product />
            <OrganicProduct />
            <AlwaysOrganic />
            <ClientReview />
            <LatestNews />
            <Guarantee />
            <FloatingButtons /> {/* Add the FloatingButtons component here */}
        </div>
    );
};

export default HomePage;
