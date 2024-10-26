import OrderDetails from '@/Components/Shared/OrderDetails';
import React from 'react';

const page = ({ params }) => {
    return (
        <div className="mt-44">
            <OrderDetails params={params}></OrderDetails>
        </div>
    );
};

export default page;

// Update generateStaticParams to include both orderId and status
export async function generateStaticParams() {
    const posts = await fetch(`https://shokher-bazar.vercel.app/orders`).then((res) => res.json());

    // Return the necessary dynamic params for each post (orderId and status)
    return posts.map((post) => ({
        orderId: post.orderId,  // Add the orderId
        status: post.status,    // Add the status
    }));
}
