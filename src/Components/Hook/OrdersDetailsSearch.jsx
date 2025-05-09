'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-toastify';
import Link from 'next/link';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const OrderDetailsSearch = ({ params }) => {
  const { Id } = useParams(); // Extract order ID from URL parameters
  const [order, setOrder] = useState(null); // State to hold the fetched order
  const [loading, setLoading] = useState(true); // State for loading indication
  const [error, setError] = useState(null); // State for error handling

  // Fetch the order details based on the ID
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`https://shokherbazar-server-three.vercel.app/orders/${Id}`);
        setOrder(response.data); // Set the fetched order in state
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Failed to fetch order data");
        toast.error("Failed to fetch order data");
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchOrder();
  }, [Id]);

  // Function to download the invoice as JPG
  const downloadJPG = () => {
    const invoiceElement = document.getElementById('invoice');
    html2canvas(invoiceElement).then((canvas) => {
      const imgData = canvas.toDataURL('image/jpeg');
      const link = document.createElement('a');
      link.href = imgData;
      link.download = `invoice_${order.orderId}.jpg`;
      link.click();
    });
  };

  // Function to download the invoice as PDF
  const downloadPDF = () => {
    const invoiceElement = document.getElementById('invoice');
    html2canvas(invoiceElement).then((canvas) => {
      const imgData = canvas.toDataURL('image/jpeg');
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`invoice_${order.orderId}.pdf`);
    });
  };

  // Render loading state
  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4 md:px-8">
        <div className="bg-white flex justify-center items-center p-6 min-h-screen rounded-lg text-center">
          <h1 className="text-lg md:text-3xl font-bold text-black">Loading...</h1>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="container mx-auto py-8 px-4 md:px-8">
        <div className="bg-white flex justify-center items-center p-6 min-h-screen rounded-lg text-center">
          <h1 className="text-lg md:text-3xl font-bold text-black">{error}</h1>
          <Link href="/">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 text-sm md:text-base mt-4">
              Go Back
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // If order is not found
  if (!order) {
    return (
      <div className="container mx-auto py-8 px-4 md:px-8">
        <div className="bg-white flex justify-center items-center p-6 min-h-screen rounded-lg text-center">
          <h1 className="text-lg md:text-3xl font-bold text-black">Order not found</h1>
          <Link href="/">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 text-sm md:text-base mt-4">
              Click here to view other products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Main rendering of the order details
  return (
    <div className="container mx-auto py-8 px-4 md:px-8">
      <div className="bg-white p-6 rounded-lg shadow-md" id="invoice">
        <div className="flex justify-between items-center border-b pb-4 mb-4 mt-10">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-black">INVOICE</h2>
            <p className="text-sm md:text-base text-gray-700">Date: {new Date(order.date).toLocaleDateString()}</p>
            <p className="text-sm md:text-base text-gray-700">Invoice ID: {order.orderId}</p>
          </div>
          <div className="mb-4 mt-6">
            <h3 className="text-base md:text-lg font-bold text-black">Invoiced To:</h3>
            <p className="text-sm md:text-base text-gray-700"><strong>Name:</strong> {order.name}</p>
            <p className="text-sm md:text-base text-gray-700"><strong>Phone:</strong> {order.phone}</p>
            <p className="text-sm md:text-base text-gray-700"><strong>Address:</strong> {order.address}</p>
          </div>
        </div>

        <div className="overflow-x-auto text-center mb-4">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="w-full bg-red-600 text-white">
                <th className="py-2 px-4">#</th>
                <th className="py-2 px-4">Item</th>
                <th className="py-2 px-4">Quantity</th>
                <th className="py-2 px-4">Unit Cost</th>
                <th className="py-2 px-4">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2 px-4">{order?.cartItems?.title}</td>
                <td className="py-2 px-4">{order?.cartItems?.quantity}</td>
                <td className="py-2 px-4">{order?.cartItems?.price} Tk</td>
                <td className="py-2 px-4">
                  {(
                    parseFloat(order?.cartItems?.price || 0) *
                    parseFloat(order?.cartItems?.quantity || 0)
                  ).toFixed(2)} Tk
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <div className="w-1/2">
            <div className="flex justify-between py-2">
              <span className="text-sm md:text-base text-gray-700">Subtotal</span>
              <span className="text-sm md:text-base text-gray-700">
                {order.subTotal.toFixed(2)} Tk
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm md:text-base text-gray-700">Delivery Charge</span>
              <span className="text-sm md:text-base text-gray-700">
                {order.deliveryCharge} Tk
              </span>
            </div>
            <div className="flex justify-between py-2 border-t border-gray-300">
              <span className="text-lg md:text-xl font-bold text-black">Total</span>
              <span className="text-lg md:text-xl font-bold text-black">{order.totalAmount} Tk</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm text-gray-600">
            Important: This is an electronically generated invoice so it doesn't require any signature.
          </p>
          <p className="text-sm text-gray-600">
            Please read all terms and policies on www.yourdomain.com for returns, replacement, and other issues.
          </p>
        </div>
      </div>

      {/* Download Buttons */}
      <div className="mt-4 flex justify-end space-x-4">
        <button
          onClick={downloadJPG}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          Download as JPG
        </button>
        <button
          onClick={downloadPDF}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800"
        >
          Download as PDF
        </button>
      </div>
    </div>
  );
};

export default OrderDetailsSearch;