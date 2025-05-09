"use client";

import { Inter } from "next/font/google";
import { useState, useContext, useEffect } from "react";
import { FaArrowLeft, FaBars } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Dashboard from "@/Components/Dashboard/Dashbord";
import { AuthContext } from "@/Components/AuthProvider";

const inter = Inter({ subsets: ["latin"] });

export default function DashboardLayout({ children }) {
  const { user, loading } = useContext(AuthContext);
  const [showSidebar, setShowSidebar] = useState(false);
  const router = useRouter();

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  useEffect(() => {
    if (!loading && !user?.email) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user?.email) {
    return <div>Redirecting to login...</div>;
  }

  return (
    <div className={`${inter.className} flex h-screen`}>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-white shadow-lg transform ${
          showSidebar ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:w-48 z-10`}
      >
        <Dashboard showSidebar={showSidebar} />
      </div>

      {/* Sidebar Toggle Button (Visible on Mobile) */}
      <button
        className="fixed top-4 left-4 z-20 bg-black text-white p-2 rounded md:hidden"
        onClick={toggleSidebar}
      >
        {showSidebar ? <FaArrowLeft /> : <FaBars />}
      </button>

      {/* Main Content */}
      <div className="flex-1  lg:ml-20 rounded-lg overflow-auto">
        <main>{children}</main>
      </div>
    </div>
  );
}
