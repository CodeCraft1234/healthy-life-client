import Link from "next/link";
import React from "react";

const Guarantee = () => {
  return (
    <div
      className="relative w-full  overflow-hidden h-[400px] md:h-[600px] bg-[#518551] bg-cover bg-center object-cover"
      style={{
        backgroundImage: "url('https://i.ibb.co.com/zhRBGrP/Whats-App-Image-2024-12-13-at-00-58-38-45db1902.jpg')",
      }}
    >
      {/* Text Content */}
      <div className="relative h-[400px] md:h-[600px] flex flex-col items-center justify-center  bg-black bg-opacity-60">
        <h1 className="text-2xl md:text-3xl italic text-white mb-2 md:mb-4">We guarantee</h1>
        <h1 className="text-3xl md:text-5xl font-bold text-white">শখের বাজার</h1>
        <button className="mt-4 px-4 md:px-6 py-2 bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition rounded">
         <Link href='/product'> MAKE AN ORDER</Link>
        </button>
      </div>
    </div>
  );
};

export default Guarantee;
