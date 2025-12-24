import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, CreditCard, ShieldCheck, User, ArrowLeft, Heart, Share2 } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [rentDays, setRentDays] = useState(1);

    useEffect(() => {
        fetchProductDetails();
    }, [id]);

    const fetchProductDetails = async () => {
        try {
            const response = await api.get(`products/${id}/`);
            setProduct(response.data);
        } catch (error) {
            console.error('Failed to fetch product details', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTransaction = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await api.post('transactions/', {
                product: product.id,
                status: 'pending',
                payment_method: 'cash',
            });
            alert('Request sent successfully!');
            navigate('/dashboard');
        } catch (error) {
            alert('Failed to process request.');
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
    if (!product) return <div className="text-center py-10">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Marketplace
            </button>

            <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
                {/* Image Gallery */}
                <div className="flex flex-col">
                    <div className="w-full aspect-w-1 aspect-h-1 bg-gray-100 rounded-3xl overflow-hidden shadow-lg">
                        <img
                            src={product.images[0]?.image || 'https://via.placeholder.com/600'}
                            alt={product.title}
                            className="w-full h-full object-center object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">{product.title}</h1>
                            <div className="mt-2 flex items-center space-x-4">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${product.product_type === 'sell' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                                    {product.product_type === 'sell' ? 'For Sale' : 'For Rent'}
                                </span>
                                <span className="text-gray-500 capitalize">{product.condition} Condition</span>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                                <Heart className="h-6 w-6 text-gray-500" />
                            </button>
                            <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                                <Share2 className="h-6 w-6 text-gray-500" />
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        <h2 className="sr-only">Product information</h2>
                        <p className="text-4xl font-bold text-gray-900">
                            ${product.price}
                            {product.product_type === 'rent' && <span className="text-xl text-gray-500 font-normal">/day</span>}
                        </p>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-lg font-medium text-gray-900">Description</h3>
                        <div className="mt-2 text-base text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.description }} />
                    </div>

                    <div className="mt-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                                    {product.seller_details?.username[0].toUpperCase()}
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-900">Seller: {product.seller_details?.username}</p>
                                    <div className="flex items-center text-green-600 text-xs mt-0.5">
                                        <ShieldCheck className="h-3 w-3 mr-1" />
                                        Verified Student
                                    </div>
                                </div>
                            </div>
                            <button className="text-primary text-sm font-medium hover:underline">View Profile</button>
                        </div>
                    </div>

                    <div className="mt-8">
                        {product.product_type === 'rent' && (
                            <div className="mb-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <label htmlFor="days" className="block text-sm font-medium text-blue-900">Rent Duration (Days)</label>
                                <div className="mt-2 flex items-center">
                                    <input
                                        type="range"
                                        min="1"
                                        max={product.max_rent_days || 30}
                                        value={rentDays}
                                        onChange={(e) => setRentDays(e.target.value)}
                                        className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <span className="ml-4 text-lg font-bold text-blue-900 w-12 text-center">{rentDays}</span>
                                </div>
                                <p className="mt-2 text-xs text-blue-600">Max rent days: {product.max_rent_days || 'N/A'}</p>
                            </div>
                        )}

                        <button
                            onClick={handleTransaction}
                            type="button"
                            className="w-full bg-gradient-to-r from-primary to-indigo-600 border border-transparent rounded-xl py-4 px-8 flex items-center justify-center text-lg font-bold text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                            {product.product_type === 'sell' ? 'Buy Now' : 'Rent Now'}
                        </button>
                    </div>

                    <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-500">
                        <div className="flex items-center">
                            <CreditCard className="h-5 w-5 mr-2 text-gray-400" />
                            Secure Payment
                        </div>
                        <div className="flex items-center">
                            <Calendar className="h-5 w-5 mr-2 text-gray-400" />
                            Tracking Available
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
