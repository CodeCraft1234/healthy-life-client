"use client";
import React from "react";
import Image from 'next/image';
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import useSocialLinks from "../Hook/useSocialLinks";

const Footer = () => {

  const [socialLinks]=useSocialLinks()

  return (
    <footer className="bg-gray-200 px-10 lg:px-28 text-black py-10">
      <div className="container mx-auto flex flex-col items-center mb-10">
        <div className="flex items-center w-full justify-center">
          <hr className="border-t-1 border-gray-600 flex-grow" />
         
        <Link href="/">
       
        <Image
            className="  p-1  mt-2"
            src={socialLinks?.logo1 || '/default-logo.png'} // Provide a default image or handle case where logo is not available
            alt="Logo"
            width={100} // Provide width
            height={60} // Provide height
          />
        </Link>
      
          <hr className="border-t-1 border-gray-600 flex-grow" />
        </div>
      </div>
      <div className="container mx-auto flex flex-wrap justify-between">
        <div className="w-full md:w-1/4 mb-6 md:mb-0 text-center md:text-left">
          <h5 className="font-bold text-xl mb-2">ADDRESS</h5>
          <p>নারায়ণগঞ্জ</p>
          <p>ঢাকা</p>
          <p>বাংলাদেশ</p>
        </div>
        <div className="w-full md:w-1/4 mb-6 md:mb-0 text-center md:text-left">
          <h5 className="font-bold text-xl mb-2">HELPLINE</h5>
          <p>
            For any kind of information <br /> call this number:
          </p>
          <div className="flex  text-center lg:justify-start justify-center items-center text-green-700">
          <FaPhoneAlt className="mr-2" />
          +88{socialLinks?.whatsapp}
        </div>
        </div>
        <div className="w-full md:w-1/4 mb-6 md:mb-0 text-center md:text-left">
          <h5 className="font-bold text-xl mb-2">OPENING HOURS</h5>
          <p>Monday - Friday: 8am - 4pm</p>
          <p>Saturday: 9am - 5pm</p>
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            <a href="#" className="hover:text-yellow-500">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-yellow-500">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="#" className="hover:text-yellow-500">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
        <div className="w-full md:w-1/4 text-center md:text-left">
          <h5 className="font-bold text-xl mb-2">NEWSLETTER</h5>
          <p>Subscribe to the weekly newsletter for all the latest updates</p>
          <div className="flex mt-2">
            <input
              type="email"
              placeholder="Your Email..."
              className="p-2 w-full text-black"
            />
            <button className="bg-yellow-500 text-black font-bold py-2 px-4 hover:text-white transition duration-300">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="container mx-auto flex flex-wrap justify-between items-center mt-10">
        <p className="text-center md:text-left w-full md:w-auto mb-4 md:mb-0">
          Copyright © 2024{" "}
          <a href="https://shokherbazarshop.com">
            <span className="text-green-800">ShokherBazar.com</span>
          </a>{" "}
          . All Rights Reserved.
        </p>
        <div className="flex justify-center md:justify-end space-x-4 w-full md:w-auto">
          <Image
            src="https://i.ibb.co/BB35LPk/footer-img1.png"
            alt="COD"
            className="w-84"
            width={336} // You should provide the width and height explicitly
            height={84} // You should provide the width and height explicitly
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
