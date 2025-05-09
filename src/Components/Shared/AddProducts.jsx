'use client'
import React, { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic'; // import dynamic
import Swal from 'sweetalert2';
import { useForm } from 'react-hook-form';

// Import Quill dynamically
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css'; // Import styles

import useAxiosPublic from '../Hook/useAxiosPublic';
import useCategory from '../Hook/useCategory';

const AddProduct = () => {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const image_hosting_key = "6fbc3358bbb1a92b78e2dee0f5ca1b94";
  const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;
  const AxiosPublic = useAxiosPublic();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [short, setDescription] = useState('');

  const [category] = useCategory()


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);
  
    try {
      const res = await AxiosPublic.post(image_hosting_api, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('API Response:', res.data); // Log the response
      
      let displayUrl = res.data.data.display_url;
      // Fix the domain issue if needed
      if (displayUrl.includes('i.ibb.co.com')) {
        displayUrl = displayUrl.replace('i.ibb.co.com', 'i.ibb.co');
      }
      return displayUrl;
    } catch (error) {
      console.error('Error uploading image:', error); // Log any errors
      throw error; // Re-throw the error to handle it elsewhere
    }
  };
  
  

  const onSubmit = async (data) => {
    try {
      const image = await uploadImage(data.image[0]);

      const { title, price, category, brand, discount } = data;
      const body = {
        title,
        currentTime,
        image,
        short,
        price,
        category,
        brand,
        discount
      };

      await AxiosPublic.post('/products', body);
      Swal.fire({
        position: 'center',
        icon: 'success',
        title: 'Product has been saved',
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error('Error uploading images or saving product:', error);
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'Failed to save product',
        showConfirmButton: true,
      });
    }
  };

  return (
    <div className="px-4 border m-5 border-gray-400 rounded-lg py-3">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">Add Product</h2>

      <form className="rounded-lg space-y-8" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              {...register('title', { required: true })}
              type="text"
              placeholder="Enter product title"
              className="mt-1 p-2 input input-bordered w-full bg-white border border-gray-300 text-base font-medium text-gray-700"
            />
            {errors.title && <span className="text-red-500 text-sm">Title is required</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Main Image</label>
            <input
              {...register('image', { required: true })}
              type="file"
              className="mt-1 p-2 file-input file-input-bordered w-full bg-white border border-gray-300 text-base font-medium text-gray-700"
            />
            {errors.image && <span className="text-red-500 text-sm">Image is required</span>}
          </div>
        </div>



        <div className="grid lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              {...register('price', { required: true })}
              type="number"
              step="0.01"
              placeholder="Enter product price"
              className="mt-1 p-2 input input-bordered w-full bg-white border border-gray-300 text-base font-medium text-gray-700"
            />
            {errors.price && <span className="text-red-500 text-sm">Price is required</span>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Discount % <span className='text-red-400'>(Optional)</span></label>
            <input
              {...register('discount')}
              type="number"
              step="0.01"
              placeholder="Enter discount percentage"
              className="mt-1 p-2 input input-bordered w-full bg-white border border-gray-300 text-base font-medium text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <input
              {...register('brand')}
              type="text"
              placeholder="Enter product brand"
              className="mt-1 p-2 border border-gray-300 input input-bordered w-full bg-white  text-base font-medium text-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>  
          <select
            {...register('category', { required: true })}
            className="mt-1 p-2 select border border-gray-300 select-bordered w-full bg-white  text-base font-medium text-gray-700"
          >
            {
            category?.map(c=><option key={c._id} value={c.categoryName}>{c.categoryName}</option>)
            }

          </select>
          {errors.category && <span className="text-red-500 text-sm">Category is required</span>}
        </div>

        <div className='p-3 pb-5 rounded-lg bg-white'>
          <label className="block text-base font-medium ml-4 text-gray-700">Description</label>
          {/** ReactQuill will render only on client-side **/}
          {typeof window !== 'undefined' && (
            <ReactQuill
              value={short}
              onChange={setDescription}
              className="mt-1 p-2  py-10 h-[400px] bg-white"
              theme="snow"
              required
            />
          )}
        </div>

        <div>
         <button>
         <input
            type="submit"
            value="Submit"
            className="bg-[#FF7701] hover:bg-red-600 text-white px-4 py-2 mb-10 rounded w-full"
          />
         </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
