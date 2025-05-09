import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaCartPlus, FaHeart } from "react-icons/fa";
import Image from "next/image";

const ProductCard = ({ item, index }) => {
  const router = useRouter();
  const {
    image,
    price,
    title,
    _id,
    id,
    description,
  } = item;

  const [expandedCards, setExpandedCards] = useState([]);

  const handleCart = (item) => {
    const { id, title, price, short, image } = item;
    const cartItem = { id, title, price, short, image };
  
    let cart = localStorage.getItem("shokhercart");
    try {
      cart = cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error("Error parsing cart from localStorage:", error);
      cart = [];
    }
  
    cart.push(cartItem);
    localStorage.setItem("shokhercart", JSON.stringify(cart));
  
    // 🔥 Fire Data Layer Event for Conversion API
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "add_to_cart",
      ecommerce: {
        currency:'BDT',
        value:price,
        items: [
          {
            item_id: id,
            item_name: title,
            price: price,
            category: "Product",
          },
        ],
      },
    });
  
    // Dispatch custom event to update the cart badge
    const event = new Event("cart-updated");
    window.dispatchEvent(event);
  
    // Navigate to cart page
    router.push("/myCart");
  };
  
  const handleFavourite = (item) => {
    const { id, title, price, short, image } = item;
    const favItem = { id, title, price, short, image };
  
    let favourite = localStorage.getItem("shokherfavourite");
    try {
      favourite = favourite ? JSON.parse(favourite) : [];
    } catch (error) {
      console.error("Error parsing favourite from localStorage:", error);
      favourite = [];
    }
  
    favourite.push(favItem);
    localStorage.setItem("shokherfavourite", JSON.stringify(favourite));
  
    // 🔥 Fire Data Layer Event for Favourite Action
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "add_to_favorite",
      ecommerce: {
        currency:'BDT',
        value:price,
        items: [
          {
            item_id: id,
            item_name: title,
            price: price,
            category: "Product",
          },
        ],
      },
    });
  
    router.push("/myFavourite");
  };
  

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="group p-0 md:p-0 lg:p-0">
    <div
      key={id}
      className="bg-white h-[330px] rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      <div className="relative group">
        <Link href={`/productDetails/${_id || id}`}>
          <div className="relative w-full h-48">
            <Image
              className="object-cover h-48 w-full"
              src={image}
              alt={title}
              layout="fill"
            />
          </div>
        </Link>
  
        <button
          onClick={() => handleFavourite(item)}
          className="absolute top-2 right-2 bg-gray-100 text-gray-800 p-2 rounded-full hover:bg-yellow-500 hover:text-white transition-all duration-300 z-10"
        >
          <FaHeart className="fas fa-heart"></FaHeart>
        </button>
      </div>
  
      <div className="p-4 flex-grow flex flex-col">
        <Link href={`/productDetails/${_id || id}`}>
          <h3 className="text-sm font-semibold mb-2 hover:text-yellow-500 transition-all duration-300">
            {title.split(" ").slice(0, 10).join(" ")}
          </h3>
        </Link>
  
        <p className="text-gray-600 mb-4 flex-grow">
          {truncateText(description, 100)}
        </p>
  
        <div className="flex justify-between items-center mt-auto">
          <span className="text-yellow-500 font-bold">{price}</span>
          <button
            onClick={() => handleCart(item)}
            className="bg-yellow-500 text-black font-bold py-2 px-4 rounded-full hover:text-white transition-all duration-300 flex items-center"
          >
            <FaCartPlus className="fas fa-shopping-cart mr-2"></FaCartPlus>
          </button>
        </div>
      </div>
    </div>
  </div>
  
  );
};

export default ProductCard;
