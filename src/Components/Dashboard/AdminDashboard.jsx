'use client'
import { useContext, useEffect, useState } from "react";
import { MdOutlinePayments, MdPeopleOutline } from "react-icons/md";
import { BsCartCheckFill, BsCartPlusFill } from "react-icons/bs";
import { AiOutlineSetting } from "react-icons/ai";
import { RxDashboard } from "react-icons/rx";
import { IoIosLogOut } from "react-icons/io";
import Head from "next/head";
import Image from "next/image"; // For optimized image handling in Next.js
import { AuthContext } from "@/Components/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import useLogo from "@/Components/Hook/useLogo";
import Link from "next/link";
import { FaCameraRetro } from "react-icons/fa";

const AdminDashboard = () => {
  const logo = useLogo();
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

  const router = useRouter();
  const pathname = usePathname(); // Get the current path
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = async () => {
    try {
      await logOut();
      router.push("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const getButtonClass = (path) => {
    return `w-full mb-2 text-start py-2 px-1 rounded-lg focus:outline-none ${
      pathname === path ? "bg-blue-500 text-white" : "text-white hover:bg-red-700"
    }`;
  };


  return (
    <div className="overflow-y-auto text-start h-screen">
      <Head>
        <title>বিশ্বস্ত-বাজার | AdminDashboard</title>
        <link rel="canonical" href="https://www.example.com/" />
      </Head>
      <div className="w-[150px]">

        <div className="flex items-center justify-center mb-8">
        <Link href="/">
          <Image
            className="h-10 w-24 sm:w-16 md:h-14 md:w-14 lg:h-16 lg:w-24 mt-2"
            src={latestLogo?.photo || '/default-logo.png'} // Provide a default image or handle case where logo is not available
            alt="Logo"
            width={112} // Provide width
            height={40} // Provide height
          />
        </Link>
        </div>

        <nav>
          <div className="space-y-2 text-start">
            <Link href="/dashboard">
              <button className={getButtonClass("/dashboard")}>
                <RxDashboard className="text-xl inline-block mr-2" />
                Dashboard
              </button>
            </Link>
            <Link href="/dashboard/allOrders">
              <button className={getButtonClass("/dashboard/allOrders")}>
                <MdOutlinePayments className="text-xl inline-block mr-2" />
                Orders
              </button>
            </Link>
            <Link href="/dashboard/allProducts">
              <button className={getButtonClass("/dashboard/allProducts")}>
                <BsCartPlusFill className="text-xl inline-block mr-2" />
                Products
              </button>
            </Link>
            <Link href="/dashboard/addProducts">
              <button className={getButtonClass("/dashboard/addProducts")}>
                <BsCartCheckFill className="text-xl inline-block mr-2" />
                Add Product
              </button>
            </Link>
            <Link href="/dashboard/category">
              <button className={getButtonClass("/dashboard/category")}>
                <FaCameraRetro className="text-xl inline-block mr-2" />
                Category
              </button>
            </Link>
            <Link href="/dashboard/customers">
              <button className={getButtonClass("/dashboard/customers")}>
                <MdPeopleOutline className="text-xl inline-block mr-2" />
                Customers
              </button>
            </Link>
            <Link href="/dashboard/pixelCodes">
              <button className={getButtonClass("/dashboard/pixelCodes")}>
                <MdPeopleOutline className="text-xl inline-block mr-2" />
                Pixel Setup
              </button>
            </Link>
            <Link href="/dashboard/settings">
              <button className={getButtonClass("/dashboard/settings")}>
                <AiOutlineSetting className="text-xl inline-block mr-2" />
                Settings
              </button>
            </Link>
            <button
              onClick={handleLogOut}
              className="mr-2 mb-2 py-2 px-4 rounded-lg bg-red-500 text-white hover:bg-red-700 focus:outline-none w-full flex items-center justify-center"
            >
              <IoIosLogOut className="text-xl mr-2" />
              Logout
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default AdminDashboard;
