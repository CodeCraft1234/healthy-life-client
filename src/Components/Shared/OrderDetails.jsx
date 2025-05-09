'use client';

import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import useAxiosPublic from '@/Components/Hook/useAxiosPublic';
import { useRouter } from 'next/navigation';

const OrderDetails = ({ params }) => {
    const { status } = params;
    const [orders, setOrders] = useState([]); 
    const AxiosPublic = useAxiosPublic(); 
    const router = useRouter();

    // Capitalize first letter of status for title
    const title = `${status.charAt(0).toUpperCase() + status.slice(1)} Orders`;

    // Filter orders based on status
    const filteredOrders = orders.filter(order => order.status === status);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await AxiosPublic.get('https://shokherbazar-server-three.vercel.app/orders'); 
                setOrders(res.data);
            } catch (error) {
                console.error('Error fetching orders:', error);
                toast.error('Failed to fetch orders');
            }
        };

        fetchOrders();
    }, [AxiosPublic]); 

    // Handle status change
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await AxiosPublic.patch(`/orders/${orderId}`, { status: newStatus });

            // Update the state to reflect the change
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order._id === orderId ? { ...order, status: newStatus } : order
                )
            );

            toast.success('Order status updated successfully');
            console.log(response.data);
        } catch (error) {
            console.error('Error updating order status:', error);
            toast.error('Failed to update order status');
        }
    };

    return (
        <div className="py-4 px-4 sm:px-6 lg:px-8">
            <h1 className="text-lg text-center md:text-3xl font-bold text-black">{title}</h1>
            <div className="rounded-lg mt-6 overflow-x-auto">
                {filteredOrders.length > 0 ? (
                    <table className="min-w-full bg-gray-200 text-black rounded-lg">
                        <thead>
                            <tr className="bg-green-300 text-black">
                                <th className="px-4 py-2 border border-gray-500">SL</th>
                                <th className="px-4 py-2 border border-gray-500">Customer Name</th>
                                <th className="px-4 py-2 border border-gray-500">Customer Phone</th>
                                <th className="px-4 py-2 border border-gray-500">Date</th>
                                <th className="px-4 py-2 border border-gray-500">Status</th>
                                <th className="px-4 py-2 border border-gray-500">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order, index) => (
                                <tr key={order._id} className={`border-b ${index % 2 === 0 ? 'bg-gray-100' : 'bg-white'} border-gray-700`}>
                                    <td className="px-4 py-2 border border-gray-500">{index + 1}</td>
                                    <td className="px-4 py-2 border border-gray-500">{order.name}</td>
                                    <td className="px-4 py-2 border border-gray-500">{order.phone}</td>
                                    <td className="px-4 py-2 border border-gray-500">{new Date(order.date).toLocaleString()}</td>
                                    <td className="px-4 py-2 border border-gray-500">
                                        <select
                                            className="border border-gray-300 p-1 rounded text-sm bg-gray-700 text-white"
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Approved">Approved</option>
                                            <option value="Packaging">Packaging</option>
                                            <option value="Shipment">Shipment</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </td>
                                    <td className="px-4 py-2 border border-gray-500">{order.totalAmount} Tk</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="bg-white text-black p-4 rounded-lg text-center">
                        <p>No orders found for {title}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderDetails;

// ✅ Fixed generateStaticParams
export async function generateStaticParams() {
    try {
        const res = await fetch('https://shokherbazar-server-three.vercel.app/orders', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch orders');

        const orders = await res.json();
        return orders.map(order => ({
            status: order.status.toLowerCase(),
        }));
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
}
