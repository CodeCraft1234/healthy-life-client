'use client';

import Link from "next/link";

const OrderSuccess = () => {


  return (
    <div className="bg-white container lg:max-w-7xl mx-auto p-5 flex justify-center items-center px-6 min-h-screen rounded-lg text-center">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold text-green-600">Order Placed Successfully</h1>
        <div className="bg-white p-6 mt-6 rounded-lg shadow-lg text-center">
          <p className="text-green-700 mb-4">
            আপনার অর্ডারটি সফলভাবে সম্পন্ন হয়েছে। আমাদের কল সেন্টার থেকে ফোন করে আপনার অর্ডারটি কনফার্ম করা হবে।
          </p>
        
          <p className="text-red-600 mb-6">
            ফেইক অর্ডার শনাক্ত করতে আপনারদের IP অ্যাড্রেস আমরা রেখে দিচ্ছি। ফেইক অর্ডার করলে আমরা তার বিরুদ্ধে আইনগত পদক্ষেপ নিব।
          </p>
          <Link href="/">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">
              অন্যান্য পণ্য দেখতে ক্লিক করুন
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
