"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/Components/AuthProvider";
import Navbar from "@/Components/Shared/Navbar";
import Footer from "@/Components/Shared/Footer";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const inter = Inter({ subsets: ["latin"] });

const queryClient = new QueryClient();

export default function RootLayout({ children }) {
  const router = useRouter();
  const [isDashboard, setIsDashboard] = useState(false);

  useEffect(() => {
    if (router.isReady) {
      // Set isDashboard based on the current path
      setIsDashboard(router.pathname.startsWith("/dashboard"));
    }
  }, [router.isReady, router.pathname]);

  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {/* Conditionally render Navbar and Footer */}
            {!isDashboard && <Navbar />}
            <main>{children}</main>
            {!isDashboard && <Footer />}
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
