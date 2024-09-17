"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/Components/AuthProvider";
import Navbar from "@/Components/Shared/Navbar";
import Footer from "@/Components/Shared/Footer";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const inter = Inter({ subsets: ["latin"] });
const queryClient = new QueryClient();

export default function RootLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {/* Render Navbar and Footer conditionally */}
            {!isDashboard && <Navbar />}
            <main>{children}</main>
            {!isDashboard && <Footer />}
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
