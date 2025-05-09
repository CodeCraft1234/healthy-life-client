import OrderDetails from '@/Components/Shared/OrderDetails';
import React from 'react';

const Page = ({ params }) => {
  return (
    <div className="mt-44">
      <OrderDetails params={params} />
    </div>
  );
};

export default Page;

// ✅ Fixed generateStaticParams function
export async function generateStaticParams() {
  try {
    const res = await fetch('https://shokherbazar-server-three.vercel.app/orders', {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch orders:', res.status);
      return [];
    }

    const orders = await res.json();

    if (!Array.isArray(orders)) {
      console.error('Unexpected API response format:', orders);
      return [];
    }

    return orders.map(order => ({
      status: order.status.toLowerCase(),
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
}
