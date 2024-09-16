// Remove 'use client' from the top of the file
// 'use client';

// Import statements
import ProductDetails from "@/Components/Products/ProductsDetails";
import { FaPhoneAlt } from "react-icons/fa";

// Function to generate metadata dynamically
export async function generateMetadata({ params }) {
    const productId = params.productId;

    // Fetch data here to generate dynamic metadata
    const productData = await fetch(`https://shokher-bazar.vercel.app/products/${productId}`, { cache: 'no-store' })
        .then((res) => res.json());

    return {
        title: productData.title || 'Default Title',
        description: productData.short || 'Default description',
        openGraph: {
            title: productData.title || 'Default Title',
            description: productData.short || 'Default description',
            images: [
                {
                    url: productData.image || '/default-image.jpg',
                    width: 800,
                    height: 600,
                    alt: productData.title || 'Product Image',
                },
            ],
            url: `https://shokher-bazar.vercel.app/products/${productId}`,
            type: 'website',
        },
    };
}

const page = ({ params }) => {
  
    return (
        <div className="mt-44">
        <ProductDetails params={params}></ProductDetails>
        </div>
    );
};

export default page;
