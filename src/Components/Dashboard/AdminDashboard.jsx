'use client';
import { useContext, useEffect, useState } from "react";
import { 
  MdOutlinePayments, MdPeopleOutline, MdCategory, MdOutlineDashboard 
} from "react-icons/md";
import { 
  BsCartCheckFill, BsCartPlusFill, BsShop
} from "react-icons/bs";
import { AiOutlineSetting, AiOutlineCode } from "react-icons/ai";
import { IoIosLogOut } from "react-icons/io";
import { FaUsers, FaProductHunt } from "react-icons/fa";
import Head from "next/head";
import Image from "next/image";
import { AuthContext } from "@/Components/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import useLogo from "@/Components/Hook/useLogo";
import Link from "next/link";

const AdminDashboard = () => {
  const logo = useLogo();
  const [latestLogo, setLatestLogo] = useState(null);

  useEffect(() => {
    if (logo && logo.length > 0) {
      const sortedLogo = [...logo].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setLatestLogo(sortedLogo[0]);
    }
  }, [logo]);

  const router = useRouter();
  const pathname = usePathname();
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
    return `w-full flex items-center gap-3 py-3 px-4 rounded-lg transition-all duration-300 text-lg font-medium shadow-sm 
    ${pathname === path ? "bg-blue-500 text-white" : "text-gray-800 hover:text-white hover:bg-red-600"}`;
  };

  return (
    <div className="bg-gray-100 border-r border-gray-300 h-screen w-64 shadow-lg px-3 py-5 fixed overflow-y-auto">
      <Head>
        <title>Admin Dashboard | বিশ্বস্ত-বাজার</title>
      </Head>

      {/* Logo */}
      <div className="flex justify-center mb-8">
        <Link href="/">
          <Image
            className="h-16 w-24 rounded"
            src={latestLogo?.photo || '/default-logo.png'}
            alt="Logo"
            width={112}
            height={40}
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        <Link href="/dashboard">
          <button className={getButtonClass("/dashboard")}> 
            <MdOutlineDashboard className="text-xl" /> Dashboard 
          </button>
        </Link>
        <Link href="/dashboard/allOrders">
          <button className={getButtonClass("/dashboard/allOrders")}> 
            <MdOutlinePayments className="text-xl" /> Orders 
          </button>
        </Link>
        <Link href="/dashboard/allProducts">
          <button className={getButtonClass("/dashboard/allProducts")}> 
            <FaProductHunt className="text-xl" /> Products 
          </button>
        </Link>
        <Link href="/dashboard/addProducts">
          <button className={getButtonClass("/dashboard/addProducts")}> 
            <BsCartCheckFill className="text-xl" /> Add Product 
          </button>
        </Link>
        <Link href="/dashboard/category">
          <button className={getButtonClass("/dashboard/category")}> 
            <MdCategory className="text-xl" /> Category 
          </button>
        </Link>
        <Link href="/dashboard/customers">
          <button className={getButtonClass("/dashboard/customers")}> 
            <FaUsers className="text-xl" /> Customers 
          </button>
        </Link>
        <Link href="/dashboard/pixelCodes">
          <button className={getButtonClass("/dashboard/pixelCodes")}> 
            <AiOutlineCode className="text-xl" /> Pixel Setup 
          </button>
        </Link>
        <Link href="/dashboard/settings">
          <button className={getButtonClass("/dashboard/settings")}> 
            <AiOutlineSetting className="text-xl" /> Settings 
          </button>
        </Link>
        <Link href="/dashboard/allUsers">
          <button className={getButtonClass("/dashboard/allUsers")}> 
            <FaUsers className="text-xl" /> Users
          </button>
        </Link>
      </nav>

      {/* Logout Button */}
      <button
        onClick={handleLogOut}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 mt-6 rounded-lg bg-red-500 text-white hover:bg-red-700 transition-all duration-300 text-lg font-medium shadow-sm"
      >
        <IoIosLogOut className="text-xl" /> Logout
      </button>
    </div>
  );
};

export default AdminDashboard;