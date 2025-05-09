'use client';

import { useState, useEffect } from 'react'; 
import { FaPhoneAlt, FaRegUserCircle, FaSpinner } from "react-icons/fa";
import { usePathname, useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import Image from 'next/image';
import axios from 'axios';
import Link from 'next/link';
import useNumbers from '../Hook/useNumber';
import ReactPlayer from 'react-player';
import useProductDetails from '../Hook/useProductDetails';
import useProducts from '../Hook/useProduct';
import useFeedbacks from '../Hook/useFeedbacks';

const ProductDetails = ({ params }) => {
    const { productId } = params;
    const { productDetails , refetch } = useProductDetails(productId);

    console.log(productDetails);
    const [selectedImage, setSelectedImage] = useState(productDetails?.image);
    const [additionalImages, setAdditionalImages] = useState(productDetails?.additionalImages); 
   console.log(productDetails?.additionalImages);
    const [feed, setFeed] = useState([]);
    const [selectedRating, setSelectedRating] = useState(0);
    const [averageRating, setAverageRating] = useState(0);
    const [totalRatings, setTotalRatings] = useState(0);
    const router = useRouter();
    const  [products]  = useProducts();
    const  [feedbacks]  = useFeedbacks();

    const [deliveryCharge, setDeliveryCharge] = useState(100);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [showFull, setShowFull] = useState(false);
    const logo = useNumbers();
   const [latestLogo, setLatestLogo] = useState(null);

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
        const fetchProduct = async () => {
            try {
    
                const data = feedbacks
                const filteredFeed = data.filter(feedback => feedback.id === productId);
                setFeed(filteredFeed);
    
                if (data && filteredFeed.length > 0) {
                    const totalRatings = filteredFeed.length;
                    const averageRating = filteredFeed.reduce((acc, feedback) => acc + feedback.rating, 0) / totalRatings;
            
                    setTotalRatings(totalRatings);
                    setAverageRating(averageRating);
                }
    
            } catch (err) {
                console.error(err);
            }
        };
    
        fetchProduct();
    }, [productId, feedbacks, products, productDetails?.category]);
    
    //////////////////////////////////////////////////////////////////////////

  const handleRatingClick = (rating) => {
    setSelectedRating(rating);
  };

  const handleSubmitted = (e) => {
    e.preventDefault();
    const textareaValue = e.target.textarea.value;
    const submissionDate = new Date().toISOString().split("T")[0];

    const body = {
      id:productDetails?._id,
      textarea: textareaValue,
      rating: selectedRating,
      submissionDate, // Just the date without time
    };
    fetch("https://shokherbazar-server-three.vercel.app/feedbacks", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((res) => res.json())
      .then((data) => {
        router.push(location.state ? location.state : `/productDetails/${productId}`);
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            title: "Success",
            text: "Feedback sent successfully",
            icon: "success",
            confirmButtonText: "Cool",
          });
          // Clear textarea after successful submission
          e.target.textarea.value = "";
          setSelectedRating(0);
        }
      });
  };

  const ratings = [1, 2, 3, 4, 5].map(stars => ({
    stars,
    count: feed.filter(feedback => feedback.rating === stars).length
  }));

  const handleDeliveryChange = (charge) => {
    setDeliveryCharge(charge);
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    const orderId = `DN${Math.floor(Math.random() * 1000) + 500}`;
    const englishDate = new Date();
  
    const orderData = {
      name,
      phone,
      address,
      cartItems: productDetails,
      deliveryCharge,
      subTotal: parseFloat(productDetails?.price),
      totalAmount: parseFloat(productDetails?.price) + parseFloat(productDetails?.deliveryCharge),
      orderId,
      status: "New",
      date: englishDate
    };
  
    axios.post('https://shokherbazar-server-three.vercel.app/orders', orderData)
      .then(res => {
        // 1. Clear cart from localStorage
        localStorage.removeItem("shokhercart");
  
        // 2. Save to local my_orders
        let myOrders = JSON.parse(localStorage.getItem("my_orders")) || [];
        myOrders.push(orderData);
        localStorage.setItem("my_orders", JSON.stringify(myOrders));
  
        // 3. Fire SweetAlert
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Your order has been successfully placed. Our staff will contact you soon.",
          showConfirmButton: false,
          timer: 1000
        });
  
        // 4. Push dataLayer ecommerce purchase event
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "purchase",
          ecommerce: {
            transaction_id: orderId,
            value: orderData.totalAmount,
            currency: "BDT",
            items: Array.isArray(orderData.cartItems)
              ? orderData.cartItems.map(item => ({
                  item_id: item._id || item.id,
                  item_name: item.title,
                  price: parseFloat(item.price),
                  quantity: item.quantity || 1
                }))
              : [{
                  item_id: orderData.cartItems._id || orderData.cartItems.id,
                  item_name: orderData.cartItems.title,
                  price: parseFloat(orderData.cartItems.price),
                  quantity: orderData.cartItems.quantity || 1
                }]
          }
        });
  
        // 5. Navigate to success page
        router.push("/orderSuccess", {
          state: {
            orderId,
            totalAmount: orderData.totalAmount
          }
        });
      })
      .catch(err => {
        console.error("Error occurred while placing order:", err);
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to place order. Please try again later.",
          showConfirmButton: true,
        });
      });
  };
  

const words = productDetails?.short ? productDetails.short.split(' ') : [];
const displayedText = showFull
  ? productDetails?.short || '' // Ensure it's a valid string
  : words.slice(0, 50).join(' ') + (words.length > 50 ? '...' : '');

  const pathname = usePathname();

  useEffect(() => {
    if (!productDetails || !productDetails.title) return; // Make sure data is ready
  
    const product = {
      id: productDetails._id || productDetails.id,
      title: productDetails.title,
      brand: productDetails.brand || "শখের বাজার",
      category: productDetails.category,
      price: parseFloat(productDetails.price),
      discount: productDetails.discount || 0,
      image: productDetails.image,
      link: productDetails.link || "", // optional
      currentTime: new Date().toISOString(),
    };
  
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "pageview",
      page: pathname,
      items: [product],
    });
  }, [pathname, productDetails]);
  
  


  if (!productDetails) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <FaSpinner className="text-red-500 text-4xl animate-spin" />
      </div>
    );
  }

    return (
        <div className="mt-0 px-5 container lg:max-w-7xl mx-auto ">
          <div className="overflow-hidden">
  <div className="flex flex-col lg:grid lg:grid-cols-5 gap-5">

    {/* Image Section */}
    <div className="order-1 lg:col-span-2">
      <Image
        src={productDetails?.image}
        alt="Selected"
        className="w-full h-72 rounded-lg md:h-[450px] lg:h-[500px] border-2 bg-gray-500 border-gray-300"
        width={500}
        height={500}
      />
    </div>

    {/* Video Section */}
    <div className="order-2 lg:col-span-5 lg:order-3">
      <div className="relative aspect-video lg:h-[500px] rounded-xl overflow-hidden w-full">
        <ReactPlayer
          url={productDetails?.link}
          width="100%"
          height="100%"
          controls
          className="absolute w-full  top-0 left-0"
        />
      </div>
    </div>

    {/* Description + Product Details */}
    <div className="order-3 lg:col-span-3 lg:order-2">
      <div className="py-5">
        <h2 className="font-bold text-black text-lg mb-2">{productDetails?.title}</h2>
        <p><span className="font-bold text-xl text-red-600">Description</span></p>
        <div>
          <p className="text-justify mb-4 bg-white" dangerouslySetInnerHTML={{ __html: displayedText }}></p>
          {words.length > 50 && (
            <button
              className="text-blue-500 underline"
              onClick={() => setShowFull(!showFull)}
            >
              {showFull ? 'Show Less' : 'Show All'}
            </button>
          )}
        </div>
        <div className="flex py-5 justify-start gap-5 flex-wrap">
          <h1>Brand: <span className="text-blue-500 font-bold">{productDetails?.brand}</span></h1>
          <h1>Sold by: <span className="text-blue-500 font-bold">{productDetails?.brand} Official</span></h1>
        </div>
        <div className="flex border-t border-b border-gray-400 py-5 justify-start gap-9 items-center flex-wrap">
          <p className="font-bold text-3xl text-red-500">৳ {productDetails?.price}</p>
          <p className="line-through text-2xl text-gray-500">৳ {parseFloat(productDetails?.price) + (productDetails?.price * productDetails?.discount / 100)}</p>
          {productDetails?.discount > 0 && (
            <div className="p-1 bg-red-500 text-white rounded-lg">New</div>
          )}
        </div>

        <div className="py-3">
          <Link href={`tel:+88${latestLogo?.facebookID || ""}`}>
            <button className="bg-[#FF7701] text-white font-bold py-2 px-4 rounded-md shadow-md w-full">
              <FaPhoneAlt className="inline-block mr-2" /> কল করতে ক্লিক করুন
            </button>
          </Link>
        </div>

        <div className="text-left">
          <p className="text-green-500 font-bold">অগ্রিম মূল্য পরিশোধে ৫% ডিসকাউন্ট</p>
          <p className="text-blue-500">ঢাকায় সিটির ডেলিভারি খরচ (১-২ দিন) - 60TK</p>
          <p className="text-blue-500">ঢাকার বাইরে থেকে হলে ডেলিভারি খরচ (২-৪ দিন) - 100TK</p>
        </div>
      </div>
    </div>
  </div>

  {/* Order Form at Bottom (mobile & large both) */}
  <div className="my-5">
    <div className="rounded-lg flex flex-col">
      <h2 className="text-lg text-black font-bold mb-4">
        অর্ডারটি কনফার্ম করতে আপনার নাম, ঠিকানা, মোবাইল নাম্বার, দিয়ে{" "}
        <span className="text-red-600">অর্ডার কনফার্ম করুন </span>বাটনে ক্লিক করুন
      </h2>
      <form className="space-y-4 text-black" onSubmit={handleOrderSubmit}>
        <div>
          <label className="block text-left text-sm font-medium">আপনার নাম</label>
          <input
            type="text"
            placeholder="আপনার নাম"
            className="w-full p-2 border border-gray-300 rounded bg-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm text-left font-medium">আপনার মোবাইল নাম্বার</label>
          <input
            type="number"
            placeholder="আপনার মোবাইল নাম্বার"
            className="w-full p-2 border border-gray-300 rounded bg-white"
            value={phone}
            onChange={(e) => {
              const inputPhone = e.target.value;
              const numericPhone = inputPhone.replace(/\D/g, '').slice(0, 11);
              setPhone(numericPhone);
            }}
            required
          />
        </div>
        <div>
          <label className="block text-left text-sm font-medium">আপনার সম্পূর্ণ ঠিকানা</label>
          <input
            type="text"
            placeholder="আপনার সম্পূর্ণ ঠিকানা"
            className="w-full p-2 border border-gray-300 rounded bg-white"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <div className="space-y-4">
          <h3 className="text-sm text-black text-left font-medium mb-2">কুরিয়ার চার্জ</h3>
          <div className="flex flex-col md:flex-row md:space-x-4">
            <label className={`flex items-center ${deliveryCharge === 100 ? 'bg-green-300' : 'bg-gray-100 hover:bg-gray-200'} transition-colors duration-300 p-4 rounded-lg shadow-md cursor-pointer`}>
              <input
                type="radio"
                name="delivery"
                checked={deliveryCharge === 100}
                onChange={() => handleDeliveryChange(100)}
                className="mr-2"
              />
              <span className="text-gray-700 font-semibold">ঢাকার বাইরে 100 টাকা</span>
            </label>
            <label className={`flex items-center ${deliveryCharge === 60 ? 'bg-green-300' : 'bg-white hover:bg-gray-200'} transition-colors duration-300 p-4 rounded-lg shadow-md cursor-pointer mt-4 md:mt-0`}>
              <input
                type="radio"
                name="delivery"
                checked={deliveryCharge === 60}
                onChange={() => handleDeliveryChange(60)}
                className="mr-2"
              />
              <span className="text-gray-700 font-semibold">ঢাকার ভিতরে 60 টাকা</span>
            </label>
          </div>
        </div>
        <button type="submit" className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-900">
          অর্ডার কনফার্ম করুন
        </button>
      </form>
    </div>
  </div>
</div>


            
              <div>
            <div className="rounded-lg    bg-white sm:order-2 md:order-2 md:col-span-2 lg:order-2 lg:col-span-2">
               
                    <div className="">

    <div className=" gap-10 my-3 ">
        <div className="  w-full   ">
      <div className="flex items-center mb-2">
        <div className="text-3xl font-semibold text-gray-800">{averageRating.toFixed(1)}</div>
        <div className="ml-2 px-2 py-1 text-lg font-medium text-yellow-500 bg-yellow-100 rounded">
          {averageRating >= 4 ? 'Excellent' : averageRating >= 3 ? 'Good' : 'Average'}
        </div>
      </div>
      <div className="flex items-center mb-4">
        <div className="flex items-center">
          {Array.from({ length: 5 }, (_, i) => (
            <svg
              key={i}
              className={`w-6 h-6 ${i < Math.round(averageRating) ? 'text-yellow-500' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.174c.969 0 1.372 1.24.588 1.81l-3.382 2.455a1 1 0 00-.363 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.383-2.455a1 1 0 00-1.176 0L5.79 18.058c-.784.57-1.84-.197-1.54-1.118l1.287-3.97a1 1 0 00-.363-1.118L1.791 9.397c-.784-.57-.38-1.81.588-1.81h4.174a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          ))}
        </div>
        <div className="ml-2 text-gray-600">{totalRatings} ratings</div>
      </div>
      <div>
  {ratings
    .sort((a, b) => b.stars - a.stars) // Sort ratings in descending order
    .map((rating) => (
      <div key={rating.stars} className="flex items-center mb-1">
        <div className="flex items-center w-24">
          {Array.from({ length: 5 }, (_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < rating.stars ? 'text-yellow-500' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.174c.969 0 1.372 1.24.588 1.81l-3.382 2.455a1 1 0 00-.363 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.383-2.455a1 1 0 00-1.176 0L5.79 18.058c-.784.57-1.84-.197-1.54-1.118l1.287-3.97a1 1 0 00-.363-1.118L1.791 9.397c-.784-.57-.38-1.81.588-1.81h4.174a1 1 0 00.95-.69l1.286-3.97z" />
            </svg>
          ))}
        </div>
        <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-500"
            style={{ width: `${(rating.count / totalRatings) * 100}%` }}
          ></div>
        </div>
        <div className="ml-2 text-gray-600">{rating.count}</div>
      </div>
    ))}
</div>

        </div>

        <div>
<button className=" bg-blue-600 px-4 py-2 rounded-md mt-10 text-white font-bold" onClick={()=>document.getElementById('my_modal_3').showModal()}>Add Your Review</button>
             <dialog id="my_modal_3" className="modal">
  <div className="modal-box p-10 rounded-lg bg-blue-200">
    <form method="dialog ">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle  absolute right-2 top-2">✕</button>
    </form>
    <div className="">
      <h2 className="text-center text-3xl font-bold">
        <span className="text-[#ff9f0d]">Pl</span>ease share your feedback
      </h2>

      <span className="flex justify-center py-4">How was your experience?</span>
      <div className="flex space-x-3 justify-center">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            title={`Rate ${rating} stars`}
            aria-label={`Rate ${rating} stars`}
            className={`${
              rating <= selectedRating ? "text-yellow-500" : "text-gray-400"
            } w-10 h-10`}
            onClick={() => handleRatingClick(rating)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
          </button>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <form onSubmit={handleSubmitted}>
          <div className="flex gap-6 mb-5">
          </div>
          <div>
            <textarea
              placeholder="Give Your Feedback"
              name="textarea"
              className="textarea bg-white rounded-lg p-5 textarea-bordered textarea-lg w-full max-w-md"
            ></textarea>
          </div>

          <div className="text-center mt-5">
            <button method="dialog"
              className="btn btn-outline p-2 bg-blue-700 hover:bg-red-600 text-white rounded-lg"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
            </dialog>
        </div>
    </div>

                {
                feed.map(feedback => (
      <div className="my-5 border-b-2 pb-5 border-gray-300" key={feedback._id}>
      <div className="flex justify-start gap-1 items-center">
        <h1 className="text-base font-bold text-black">
          <FaRegUserCircle />
        </h1>
        <h1 className="text-base mr-10">User</h1>
        <div className="rating rating-sm">
          {[...Array(5)].map((_, index) => (
            <input
              key={index}
              type="radio"
              name={`rating-${feedback._id}`}
              className={`opacity-0 absolute ${
                feedback.rating >= index + 1 ? 'checked' : ''
              }`}
              readOnly
            />
          ))}
          <div className="flex">
            {[...Array(5)].map((_, index) => (
              <svg
                key={index}
                className={`w-4 h-4 fill-current ${
                  feedback.rating >= index + 1 ? 'text-yellow-500' : 'text-gray-400'
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 2c-.3 0-.5.1-.7.3l-4.5 6.5-6.4.9c-.4.1-.7.5-.7.9 0 .4.3.8.6.9l5 3.9-1.5 6c-.1.3 0 .6.2.9.2.3.5.4.8.4.1 0 .2 0 .3-.1L12 18l5.2 3c.1 0 .2.1.3.1.3 0 .6-.1.8-.4.2-.3.3-.6.2-.9l-1.5-6 5-3.9c.3-.2.6-.5.6-.9s-.3-.8-.7-.9l-6.4-.9-4.5-6.5c-.2-.2-.4-.3-.7-.3z"
                />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <h1 className="text-base text-red-400 font-bold">{feedback.textarea}</h1>
    </div>
                  ))
                 }

             </div>
             </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-5">
  {productDetails?.additionalImages?.map((p, index) => (
    <div key={index} className="flex justify-center">
       <Image
      src={p} // p is the image URL directly
      alt="Selected"
      className="w-full h-72 rounded-lg md:h-[450px] lg:h-[500px] border-2 bg-gray-500 border-gray-300"
      width={500}
      height={500}
    />
    </div>
  ))}
</div>


        
        </div>
    );
};

export default ProductDetails;
