'use client'
import { useContext } from "react";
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

const AdminDashboard = () => {
  const logo = useLogo();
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

  const handleLogoClick = () => {
    router.push("/"); // Navigate to home programmatically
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
          
              <Image onClick={handleLogoClick}
                className="mt-2"
                src={logo[0]?.photo || "/default-logo.png"} // Use a default image or handle missing image case
                alt="Logo"
                width={96} // Adjust width to your needs
                height={72} // Adjust height to your needs
                layout="intrinsic" // or 'fixed' if you want fixed size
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
            <Link href="/dashboard/customers">
              <button className={getButtonClass("/dashboard/customers")}>
                <MdPeopleOutline className="text-xl inline-block mr-2" />
                Customers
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
