'use client';

import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import useAxiosPublic from "../Hook/useAxiosPublic";
import { useParams } from "next/navigation";

const UpdateProducts = () => {
  const { productId } = useParams();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const imageHostingKey = "6fbc3358bbb1a92b78e2dee0f5ca1b94";
  const imageHostingApi = `https://api.imgbb.com/1/upload?key=${imageHostingKey}`;
  const AxiosPublic = useAxiosPublic();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to upload an image
  const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const res = await AxiosPublic.post(imageHostingApi, formData, {
        headers: { "content-type": "multipart/form-data" },
      });
      return res.data;
    } catch (error) {
      Swal.fire("Error!", "Image upload failed. Please try again.", "error");
      throw new Error("Image upload failed");
    }
  };

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://shokherbazar-server-three.vercel.app/products/${productId}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch product data');
        const productData = await res.json();
        setProduct(productData);

        // Set default form values
        setValue("title", productData.title);
        setValue("short", productData.short );
        setValue("price", productData.price);
        setValue("category", productData.category );
        setValue("brand", productData.brand );
        setValue("discount", productData.discount );
        setValue("link", productData.link ); 
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, setValue]);

  if (loading) return <p>Loading...</p>;

  const onSubmit = async (data) => {
    const defaultImage = "https://i.ibb.co/gWcmHLS/IMG-20241120-WA0018.jpg";
    let imageUrls = product.additionalImages || Array(6).fill(defaultImage); // Default array of 8 images
    const uploadedImages = [];

    // Upload new images
    for (let i = 0; i < 6; i++) {
      const imageFile = data[`image${i}`]?.[0];
      if (imageFile) {
        try {
          const uploadedImage = await uploadImage(imageFile);
          uploadedImages.push(uploadedImage.data.display_url);
        } catch {
          return;
        }
      } else {
        uploadedImages.push(imageUrls[i]); // Keep the default or existing image
      }
    }

    // Update main image
    let mainImage = product.image || defaultImage;
    if (data.image?.[0]) {
      try {
        const uploadedMainImage = await uploadImage(data.image[0]);
        mainImage = uploadedMainImage.data.display_url;
      } catch {
        return;
      }
    }

    const { title, short, price, category, brand, discount, link } = data;

    const body = {
      title: title || product.title,
      image: mainImage,
      currentTime: new Date(),
      additionalImages: uploadedImages.slice(0, 6), 
      short: short || product.short ,
      price: price || product.price ,
      category: category || product.category ,
      brand: brand || product.brand ,
      discount: discount || product.discount || 0,
      link: link || product.link ,
    };

    try {
      await AxiosPublic.patch(`/products/${productId}`, body);
      Swal.fire("Updated!", "This product has been updated.", "success");
    } catch (error) {
      Swal.fire("Error!", "Product update failed. Please try again.", "error");
    }
  };

  return (
    <div className="px-4">
      <div className="text-center">
        <h2 className="text-xl font-bold py-5 text-pink-600">Update {product.title || "Product"}</h2>
      </div>
      <form className="bg-white shadow-lg rounded-lg p-8 space-y-8" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              {...register("title", { required: "Title is required" })}
              type="text"
              placeholder="Enter product title"
              className="mt-1 input input-bordered border border-gray-500 bg-white text-black w-full p-2"
            />
            {errors.title && <span className="text-red-500 text-sm">{errors.title.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Main Image</label>
            <input
              {...register(`image`)}
              type="file"
              className="mt-1 file-input file-input-bordered w-full bg-white p-2 text-base font-medium border border-gray-500"
            />
          </div>
          {[...Array(6)].map((_, i) => (
            <div key={i}>
              <label className="block text-sm font-medium text-gray-700">Image {i + 1}</label>
              <input
                {...register(`image${i}`)}
                type="file"
                className="mt-1 file-input file-input-bordered w-full bg-white p-2 text-base font-medium border border-gray-500"
              />
            </div>
          ))}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Link</label>
          <input
            {...register("link")}
            type="text"
            placeholder="Enter youtube link"
            className="mt-1 input input-bordered w-full bg-white p-2 text-base font-medium border border-gray-500"
          />
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              {...register("price")}
              type="number"
              placeholder="Enter product price"
              className="mt-1 input input-bordered w-full bg-white p-2 text-base font-medium border border-gray-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Discount</label>
            <input
              {...register("discount")}
              type="number"
              placeholder="Enter discount percentage"
              className="mt-1 input input-bordered w-full bg-white p-2 text-base font-medium border border-gray-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <input
              {...register("brand")}
              type="text"
              placeholder="Enter product brand"
              className="mt-1 input input-bordered border border-gray-500 w-full bg-white p-2 text-base font-medium "
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <select
            {...register("category")}
            defaultValue={product.category}
            className="mt-1 select select-bordered border border-gray-500 w-full bg-white p-2 text-base font-medium "
          >
            <option value="food">Food</option>
            <option value="islamicBook">Islamic Book</option>
            <option value="drink">Drink</option>
            <option value="allBook">All Book</option>
            <option value="toy">Toys</option>
            <option value="internet">Internet</option>
            <option value="electronic">Electronic</option>
            <option value="দাঁড়ি সিরাম">দাঁড়ি সিরাম</option>
          </select>
        </div>
        <div>
  <label className="block text-sm font-medium text-gray-700">Description</label>
  <ReactQuill
    theme="snow"
    className="mt-1 p-4 bg-white border border-gray-300 rounded-md"
    value={product.short || ""} // Default value from `product`
    onChange={(value) => setValue("short", value)} // Sync changes with `react-hook-form`
  />
  {errors.short && <span className="text-red-500 text-sm">{errors.short.message}</span>}
</div>

        <div className="flex justify-end">
          <button type="submit" className="btn btn-primary bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProducts;
