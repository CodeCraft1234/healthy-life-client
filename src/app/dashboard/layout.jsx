"use client";

import { Inter } from "next/font/google";
import { useState, useContext, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Dashboard from "@/Components/Dashboard/Dashbord"; // Correct path to Dashboard component
import { AuthContext } from "@/Components/AuthProvider";


const inter = Inter({ subsets: ["latin"] });

export default function DashboardLayout({ children }) {
  const { user } = useContext(AuthContext); // Access user from context
  const [showSidebar, setShowSidebar] = useState(false);
  const router = useRouter();

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  // Use effect to redirect if the user is not authenticated
  useEffect(() => {
    if (!user?.email) {
      router.push("/login"); // Redirect to login page if not authenticated
    }
  }, [user, router]);

  // If user is not authenticated, don't render the dashboard (optional loading or null state)
  if (!user?.email) {
    return <div>Loading...</div>; // Optionally display a loading state while redirecting
  }

  return (
    <div className={inter.className}>
      <div className="flex relative">
        {/* Sidebar */}
        <div className="absolute md:static lg:w-auto grid top-0 gap-8 lg:gap-8 z-10">
          <Dashboard showSidebar={showSidebar} />
          <div
            className="absolute right-0 top-0 text-right lg:hidden"
            onClick={toggleSidebar}
          >
            <button className="bg-black text-white p-2 md:hidden">
              {showSidebar && <FaArrowLeft />}
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="bg-gray-200 lg:ml-44 min-h-screen rounded-lg w-full lg:col-span-2">
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
