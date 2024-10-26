"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
import { FaBox, FaCartPlus, FaHeart, FaPhoneAlt, FaTimes, FaBars, FaUserCircle } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { AuthContext } from "../AuthProvider";
import useLogo from "../Hook/useLogo";
import Link from "next/link";
import useNumbers from "../Hook/useNumber";
import Image from "next/image";
import useProduct from "../Hook/useProduct";

const NavBar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const { products } = useProduct();
  const logo = useLogo();
  const [latestLogo, setLatestLogo] = useState(null);
  const links = useNumbers();
  const [latestLinks, setLatestLinks] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (logo && logo.length > 0) {
      const sortedLogo = [...logo].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      const latest = sortedLogo[0];
      setLatestLogo(latest);
    }
  }, [logo]);

  useEffect(() => {
    if (links && links.length > 0) {
      const sortedLinks = [...links].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      const latest = sortedLinks[0];
      setLatestLinks(latest);
    }
  }, [links]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      const parsedCart = JSON.parse(storedCart);
      const cartWithQuantity = parsedCart.map((item) => ({
        ...item,
        quantity: item.quantity || 1,
      }));
      setCartItems(cartWithQuantity);
    }
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filteredProducts = products?.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filteredProducts);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery, products]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search/${searchQuery}`);
    setSearchQuery("");
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogOut = () => {
    logOut().then().catch();
    navigate("/");
  };

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const [cartLength, setCartLength] = useState(0);

  // Function to update the cart length
  const updateCartLength = () => {
    const cartData = JSON.parse(localStorage.getItem('shokhercart') || '[]');
    setCartLength(cartData.length);
  };

  useEffect(() => {
    // Call updateCartLength on component mount
    updateCartLength();

    // Set up event listener for localStorage changes (in the same tab)
    window.addEventListener('storage', updateCartLength);

    // Set up a custom event listener
    window.addEventListener('cart-updated', updateCartLength);

    // Clean up event listeners
    return () => {
      window.removeEventListener('storage', updateCartLength);
      window.removeEventListener('cart-updated', updateCartLength);
    };
  }, []);

  return (
    <div className={`navbar bg-white py-2 text-black flex justify-between rounded-md shadow-lg fixed pr-4 lg:pr-28 px-4 lg:px-24 w-full z-30 border-b ${user ? "top-0" : "top-0"}`}>
      <div className="justify-between flex items-center">
        <button
          className="btn btn-ghost lg:hidden"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <FaTimes className="h-6 w-6" />
          ) : (
            <FaBars className="h-6 w-6" />
          )}
        </button>
        {/* Sidebar/Dropdown for Mobile */}
        {isMenuOpen && (
          <div className="absolute top-12 left-0 w-full bg-white text-black shadow-lg rounded-md lg:hidden">
            <nav className="flex flex-col">
              {[
                { path: "/", label: "Home" },
                { path: "/myOrders", label: "Orders" },
                { path: "/myCart", label: "Cart" },
                { path: "/myFavourite", label: "Favourite" },
                { path: "/product", label: "Products" },
                { path: "/blog", label: "Blog" },
                { path: "/contact", label: "Contact" },
              ].map((link, index) => (
                <Link
                  key={index}
                  className="block px-4 py-2 hover:bg-gray-100"
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}

        {/* Logo */}
        
        <Link href="/">
       
        <Image
            className="h-10 w-24 p-1 sm:w-16 md:h-14 md:w-14 lg:h-16 lg:w-24 mt-2"
            src={latestLogo?.photo || '/default-logo.png'} // Provide a default image or handle case where logo is not available
            alt="Logo"
            width={112} // Provide width
            height={40} // Provide height
          />
        </Link>
       
      </div>

      <div className="navbar-center hidden ml-10 lg:flex justify-center items-center space-x-5">
        <Link href="/product" className="text-black hover:text-gray-700">
          Products
        </Link>
        <Link href="/blog" className="text-black hover:text-gray-700">
          Blog
        </Link>
        <Link href="/contact" className="text-black hover:text-gray-700">
          Contact
        </Link>
      </div>

      <div className="navbar-center flex-grow flex text-black justify-center items-center px-4 lg:px-12">
        <form className="relative w-full lg:w-[300px]" onSubmit={handleSearch}>
          <input
            type="text"
            id="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for..."
            className="w-full lg:w-[300px] rounded-md bg-white text-black border border-gray-600 p-2 shadow-sm"
          />
          <button
            type="submit"
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-600 hover:text-gray-700"
            aria-label="Search"
          >
            <CiSearch className="h-5 w-5" />
          </button>
          {suggestions?.length > 0 && (
            <div className="absolute z-10 mt-2 w-full lg:w-[400px] bg-white border border-gray-200 rounded-md shadow-lg">
              <ul className="max-h-60 overflow-auto">
                {suggestions.map((product) => (
                  <li key={product.id} className="p-2 hover:bg-gray-100">
                    <Link href={`search/${product.title}`} onClick={() => setSearchQuery("")}>
                      {product.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>

      <div className="navbar-end hidden lg:flex items-center space-x-4 lg:space-x-3">
        {/* Call to Order for Mobile */}
        <div className="flex md:hidden items-center text-red-800">
          <FaPhoneAlt className="mr-2" />
          +88{latestLinks?.facebookID}
        </div>

        {/* Call to Order for Desktop */}
        <div className="hidden md:flex flex-col items-center text-black">
          <h1 className="hidden md:block">Call to Order Now</h1>
          <div className="text-base flex items-center text-red-800">
            <FaPhoneAlt className="mr-2" />
            +88{latestLinks?.facebookID}
          </div>
        </div>

        <Link href="/myCart" className="relative text-xl text-black">
          <FaCartPlus />
          {/* Display the cart length as a badge or superscript */}
          {cartLength > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs px-1">
              {cartLength}
            </span>
          )}
        </Link>
        <Link href="/myOrders" className="block py-2 hover:bg-gray-100">
          <FaBox className="inline" />
        </Link>
        <Link href="/myFavourite" className="block py-2 hover:bg-gray-100">
          <FaHeart className="inline" />
        </Link>
        <h1 className="block py-2 hover:bg-gray-100">
          <FaUserCircle className="inline" />
        </h1>

        <div className="items-center">
          {user?.displayName ? (
            <div className="relative" ref={dropdownRef}>
              <label
                tabIndex={0}
                className="relative cursor-pointer"
                onClick={toggleDropdown}
              >
                <Image
                  className="h-8 w-8 rounded-full"
                  src={user.photoURL || '/default-avatar.png'} // Provide a default image or handle case where photoURL is not available
                  alt="Profile"
                  width={32} // Provide width
                  height={32} // Provide height
                />
                {/* Dropdown Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="absolute right-0 bottom-0 h-4 w-4 bg-white rounded-full"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={isOpen ? 'M19 15l-7-7-7 7' : 'M19 9l-7 7-7-7'}
                  />
                </svg>
              </label>

              {/* Dropdown Menu */}
              {isOpen && (
                <ul
                  tabIndex={0}
                  className="absolute mt-3 text-white right-1 z-[1] p-1 rounded-box w-52 shadow-lg bg-[#2e353a]"
                >
                  <div className="p-4 text-center">
                    <Image
                      className="h-16 w-16 rounded-full mx-auto"
                      src={user?.photoURL || '/default-avatar.png'} // Provide a default image or handle case where photoURL is not available
                      alt="Profile"
                      width={64} // Provide width
                      height={64} // Provide height
                    />
                    <Link
                      className="text-white font-bold"
                      href={'/dashboard/updateProfile'}
                    >
                      <h1 className="my-2">
                        {user?.displayName?.split(' ')[0]}
                      </h1>
                    </Link>

                    <div className="text-start">
                      <div className="text-center">
                        <Link href={'/dashboard'}>
                          <p className="text-white bg-[#394148] hover:bg-blue-500 text-sm border border-gray-500 rounded-lg py-1.5 mt-2 px-3">
                            Dashboard
                          </p>
                        </Link>
                      </div>
                      <div className="text-center">
                        <Link href={'/dashboard/updateProfile'}>
                          <p className="text-white bg-[#394148] hover:bg-blue-500 text-sm border border-gray-500 rounded-lg py-1.5 mt-2 px-3">
                            Update Profile
                          </p>
                        </Link>
                      </div>
                    </div>
                    <hr className="my-2" />
                    <h1
                      onClick={handleLogOut}
                      className={({ isActive }) =>
                        isActive
                          ? 'underline text-blue-700'
                          : 'hover:text-gray-600'
                      }
                    >
                      <button className="py-1 px-3 rounded-lg bg-red-500 text-white font-bold">
                        Log Out
                      </button>
                    </h1>
                  </div>
                </ul>
              )}
            </div>
          ) : (
            <Link href="/login">
              <button className="font-avenir px-3 py-1 bg-neutral rounded text-white">
                Login
              </button>
            </Link>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default NavBar;
