import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { UploadCloud, DollarSign, Tag, Type, Image as ImageIcon } from 'lucide-react';

const AddListing = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);

    const productType = watch("product_type", "sell");

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('categories/');
            setCategories(response.data);
        } catch (error) {
            console.error('Failed to fetch categories', error);
        }
    };

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('price', data.price);
        formData.append('condition', data.condition);
        formData.append('product_type', data.product_type);
        formData.append('category_id', data.category_id);
        formData.append('commission_percentage', data.commission_percentage || 30);

        if (data.product_type === 'rent') {
            formData.append('max_rent_days', data.max_rent_days);
        }

        if (data.image[0]) {
            formData.append('uploaded_images', data.image[0]);
        }

        try {
            await api.post('products/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            navigate('/');
        } catch (error) {
            console.error("Listing creation failed:", error.response?.data);
            const errorMsg = error.response?.data
                ? JSON.stringify(error.response.data)
                : 'Failed to create listing. Please check your inputs.';
            alert(`Failed to create listing: ${errorMsg}`);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
            <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
                <div className="md:grid md:grid-cols-3 md:gap-6">
                    <div className="md:col-span-2 p-8">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-6 gap-6">
                                <div className="col-span-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                    <input
                                        {...register("title", { required: true })}
                                        type="text"
                                        className="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 rounded-xl px-4 py-3"
                                        placeholder="e.g. Calculus Textbook, 3rd Edition"
                                    />
                                </div>

                                <div className="col-span-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        {...register("description", { required: true })}
                                        rows={4}
                                        className="shadow-sm focus:ring-primary focus:border-primary mt-1 block w-full sm:text-sm border border-gray-300 rounded-xl px-4 py-3"
                                        placeholder="Describe the condition, features, and any other details..."
                                    />
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        {...register("category_id", { required: true })}
                                        className="mt-1 block w-full py-3 px-4 border border-gray-300 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                                    <select
                                        {...register("condition")}
                                        className="mt-1 block w-full py-3 px-4 border border-gray-300 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                    >
                                        <option value="used">Used</option>
                                        <option value="new">New</option>
                                    </select>
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                    <div className="mt-1 flex rounded-xl shadow-sm">
                                        <select
                                            {...register("product_type")}
                                            className="flex-1 block w-full py-3 px-4 border border-gray-300 bg-white rounded-xl focus:ring-primary focus:border-primary sm:text-sm"
                                        >
                                            <option value="sell">Sell</option>
                                            <option value="rent">Rent</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500 sm:text-sm">$</span>
                                        </div>
                                        <input
                                            {...register("price", { required: true })}
                                            type="number"
                                            step="0.01"
                                            className="focus:ring-primary focus:border-primary block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-xl py-3"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                {productType === 'rent' && (
                                    <div className="col-span-6 sm:col-span-3">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Rent Days</label>
                                        <input
                                            {...register("max_rent_days")}
                                            type="number"
                                            className="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 rounded-xl px-4 py-3"
                                        />
                                    </div>
                                )}

                                <div className="col-span-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Commission (%)</label>
                                    <input
                                        {...register("commission_percentage")}
                                        type="number"
                                        defaultValue={30}
                                        className="mt-1 focus:ring-primary focus:border-primary block w-full shadow-sm sm:text-sm border-gray-300 rounded-xl px-4 py-3"
                                    />
                                    <p className="mt-2 text-xs text-gray-500">Higher commission increases listing priority in search results.</p>
                                </div>

                                <div className="col-span-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-primary transition-colors cursor-pointer bg-gray-50">
                                        <div className="space-y-1 text-center">
                                            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="flex text-sm text-gray-600 justify-center">
                                                <label
                                                    htmlFor="file-upload"
                                                    className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary"
                                                >
                                                    <span>Upload a file</span>
                                                    <input id="file-upload" {...register("image", { required: true })} type="file" className="sr-only" accept="image/*" />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs text-gray-500">
                                                PNG, JPG, GIF up to 10MB
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-6">
                                <button
                                    type="button"
                                    onClick={() => navigate('/')}
                                    className="bg-white py-3 px-6 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary mr-4"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="inline-flex justify-center py-3 px-8 border border-transparent shadow-lg text-sm font-bold rounded-xl text-white bg-gradient-to-r from-primary to-indigo-600 hover:from-indigo-600 hover:to-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all transform hover:-translate-y-0.5"
                                >
                                    Post Listing
                                </button>
                            </div>
                        </form>
                    </div>
                </div >
            </div >
        </div >
    );
};

export default AddListing;
