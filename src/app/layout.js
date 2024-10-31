'use client';
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/Components/AuthProvider";
import Navbar from "@/Components/Shared/Navbar";
import Footer from "@/Components/Shared/Footer";
import { usePathname, useRouter } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });
const queryClient = new QueryClient();

export default function RootLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <html lang="en">
      <head>
        <title>ShokherBazar</title>
        <link rel="icon" href="https://i.ibb.co/Yd80zHP/Sokher-Bazar.webp" type="image/png" />

      </head>
      <body className={inter.className}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {!isDashboard && <Navbar />}
            <main>{children}</main>
            {!isDashboard && <Footer />}
          </AuthProvider>
        </QueryClientProvider>
        <noscript>
          <Image
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2072786236492876&ev=PageView&noscript=1"
            alt="Meta Pixel Tracking"
          />
        </noscript>
      </body>
    </html>
  );
}
