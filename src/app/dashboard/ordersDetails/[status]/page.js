
import OrderDetails from '@/Components/Shared/OrderDetails';
import React from 'react';


const page = ({params}) => {


    return (
        <div className="py-4 px-4 sm:px-6 lg:px-8">
          <OrderDetails params={params}></OrderDetails>
        </div>
    );
};

export default page;

export async function generateStaticParams() {
  try {
    const res = await fetch('https://shokherbazar-server-three.vercel.app/orders', {
      cache: 'no-store',
    });

    // ✅ Handle API failure (402 or other errors)
    if (!res.ok) {
      console.error(`Failed to fetch orders: ${res.status}`);
      return []; // Return an empty array to prevent build failure
    }

    const data = await res.json();

    // ✅ Ensure `data` is an array before mapping
    if (!Array.isArray(data)) {
      console.error('Unexpected API response format:', data);
      return [];
    }

    return data.map((order) => ({
      status: order.status ? order.status.toString() : 'unknown',
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return []; // Return an empty array to avoid crashing
  }
}

