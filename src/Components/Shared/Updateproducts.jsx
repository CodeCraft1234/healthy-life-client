'use client';

import Swal from "sweetalert2";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // Import ReactQuill CSS
import useAxiosPublic from "../Hook/useAxiosPublic";
import { useParams } from "next/navigation"; // Ensure you're using this correctly

const UpdateProducts = () => {
    const { productId } = useParams(); // Get the product ID from the URL
    const { register, handleSubmit, formState: { errors }, setValue } = useForm();
    const image_hosting_key = "6fbc3358bbb1a92b78e2dee0f5ca1b94";
    const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;
    const AxiosPublic = useAxiosPublic();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true); // Track loading state

    // Fetch product data
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://shokher-bazar.vercel.app/products/${productId}`, { cache: 'no-store' });
                if (!res.ok) {
                    throw new Error('Failed to fetch product data');
                }
                const productData = await res.json();
                setProduct(productData);
                
                // Set form values using setValue from react-hook-form
                setValue("title", productData.title);
                setValue("short", productData.short);
                setValue("price", productData.price);
                setValue("category", productData.category);
                setValue("brand", productData.brand);
                setValue("discount", productData.discount);
                
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false); // Set loading to false after fetching
            }
        };

        fetchProduct();
    }, [productId, setValue]);

    // Show loading state if data is being fetched
    if (loading) {
        return <p>Loading...</p>;
    }

    const onSubmit = async (data) => {
        let imageUrl = product.image; // Use the existing image URL as the default

        // Check if a new image is uploaded
        if (data.image && data.image[0]) {
            const formData = new FormData();
            formData.append("image", data.image[0]);
            try {
                const res = await AxiosPublic.post(image_hosting_api, formData, {
                    headers: { "content-type": "multipart/form-data" },
                });
                imageUrl = res.data.data.display_url; // Use the new uploaded image URL
            } catch (error) {
                Swal.fire({
                    title: "Error!",
                    text: "Image upload failed. Please try again.",
                    icon: "error",
                });
                return;
            }
        }

        const { title, short, price, category, brand, discount } = data;
        const body = {
            title,
            currentTime: new Date(), // Ensure currentTime is set
            image: imageUrl, // Use the determined image URL
            short,
            price,
            category,
            brand,
            discount: discount || 0, // Set discount to 0 if not provided
        };

        try {
            await AxiosPublic.patch(`/products/${productId}`, body);
            Swal.fire({
                title: "Updated!",
                text: "This product has been updated.",
                icon: "success",
            });
        } catch (error) {
            Swal.fire({
                title: "Error!",
                text: "Product update failed. Please try again.",
                icon: "error",
            });
        }
    };

    return (
        <div className="px-4">
            <div className="text-center">
                <h2 className="text-xl font-bold py-5 text-pink-600">Update {product.title}</h2>
            </div>

            <form className="bg-white shadow-lg rounded-lg p-8 space-y-8" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid lg:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                            {...register("title", { required: "Title is required" })}
                            type="text"
                            placeholder="Enter product title"
                            className="mt-1 input input-bordered border-gray-400 border border-1 bg-white text-black w-full p-2 text-base font-medium "
                        />
                        {errors.title && <span className="text-red-500 text-sm">{errors.title.message}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Image</label>
                        <input
                            {...register("image")}
                            type="file"
                            className="mt-1 file-input border file-input-bordered w-full bg-white p-2 text-base font-medium border-gray-400  text-gray-700"
                        />
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price</label>
                        <input
                            {...register("price")}
                            type="number"
                            placeholder="Enter product price"
                            className="mt-1 input input-bordered p-2 w-full border-gray-400 border border-1 bg-white text-black text-base font-medium "
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Discount <span className='text-red-400'>(Optional)</span></label>
                        <input
                            {...register("discount")}
                            type="number"
                            placeholder="Enter discount percentage"
                            className="mt-1 input input-bordered p-2 border-gray-400 w-full border border-1 bg-white text-black text-base font-medium "
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Brand</label>
                        <input
                            {...register("brand")}
                            type="text"
                            placeholder="Enter product brand"
                            className="mt-1 input input-bordered p-2 w-full bg-white border border-1  text-black text-base font-medium border-gray-400"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select
                        {...register("category")}
                        defaultValue={product.category}
                        className="mt-1 select select-bordered border border-1 bg-white text-black border-gray-400 p-2 w-full  text-base font-medium "
                    >
                        <option value="food">Food</option>
                        <option value="islamicBook">Islamic Book</option>
                        <option value="drink">Drink</option>
                        <option value="allBook">All Book</option>
                        <option value="toy">Toys</option>
                        <option value="internet">Internet</option>
                        <option value="electronic">Electronic</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <ReactQuill
                        {...register("short")}
                        className="mt-1 p-4 py-10 h-[400px] bg-white border border-gray-300 rounded-md"
                        theme="snow"
                        required
                    />
                </div>

                <div>
                    <input
                        type="submit"
                        value="Submit"
                        className="btn btn-block bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded"
                    />
                </div>
            </form>
        </div>
    );
};

export default UpdateProducts;
