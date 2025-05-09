"use client";
import { useEffect } from "react";
import Script from "next/script"; 
import AuthProvider from "@/Components/AuthProvider";
import Navbar from "@/Components/Shared/Navbar";
import Footer from "@/Components/Shared/Footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import "./globals.css";

const GTM_ID = "GTM-W7HJC2VP"; // Your GTM ID

const queryClient = new QueryClient();

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "pageview",
      page: pathname,
    });
  }, [pathname]); 

  return (
    <html lang="en">
      <head>
        <title>ShokherBazar</title>
        <link
          rel="icon"
          href="https://i.ibb.co/Yd80zHP/Sokher-Bazar.webp"
          type="image/png"
        />

        {/* ✅ GTM Script (Head) */}
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': 
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
      </head>
      <body>
        {/* ✅ GTM (noscript) Fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {!isDashboard && <Navbar />}
            <main>{children}</main>
            {!isDashboard && <Footer />}
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
