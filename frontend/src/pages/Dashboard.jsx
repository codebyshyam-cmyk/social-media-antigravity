import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Package, ShoppingCart, Clock, TrendingUp, DollarSign } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [myListings, setMyListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchDashboardData();
        }
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            const [txResponse, listingsResponse] = await Promise.all([
                api.get('transactions/'),
                api.get('products/')
            ]);
            setTransactions(txResponse.data);
            const myProducts = listingsResponse.data.filter(p => p.seller === user?.id);
            setMyListings(myProducts);
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
                <p className="mt-2 text-gray-500">Welcome back, {user?.username}. Here's what's happening with your account.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
                <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 p-6 transition-all hover:shadow-md">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-indigo-50 rounded-xl p-3">
                            <Package className="h-6 w-6 text-primary" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dt className="text-sm font-medium text-gray-500 truncate">Active Listings</dt>
                            <dd className="text-2xl font-bold text-gray-900">{myListings.length}</dd>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 p-6 transition-all hover:shadow-md">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-emerald-50 rounded-xl p-3">
                            <ShoppingCart className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Orders</dt>
                            <dd className="text-2xl font-bold text-gray-900">{transactions.length}</dd>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 p-6 transition-all hover:shadow-md">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-blue-50 rounded-xl p-3">
                            <TrendingUp className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Sales</dt>
                            <dd className="text-2xl font-bold text-gray-900">$0.00</dd>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 p-6 transition-all hover:shadow-md">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-purple-50 rounded-xl p-3">
                            <DollarSign className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dt className="text-sm font-medium text-gray-500 truncate">Earnings</dt>
                            <dd className="text-2xl font-bold text-gray-900">$0.00</dd>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Transactions */}
                <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="text-lg leading-6 font-bold text-gray-900">Recent Activity</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                        <ul className="divide-y divide-gray-100">
                            {transactions.map((tx) => (
                                <li key={tx.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0">
                                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                                    <Clock className="h-5 w-5 text-gray-500" />
                                                </div>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {tx.product_details?.title}
                                                </div>
                                                <div className="text-xs text-gray-500 mt-0.5">
                                                    {new Date(tx.created_at).toLocaleDateString()} • {tx.payment_method}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="ml-2 flex-shrink-0 flex">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${tx.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {tx.status}
                                            </span>
                                        </div>
                                    </div>
                                </li>
                            ))}
                            {transactions.length === 0 && (
                                <li className="px-6 py-8 text-center text-gray-500 italic">No recent activity found.</li>
                            )}
                        </ul>
                    </div>
                </div>

                {/* My Listings */}
                <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="text-lg leading-6 font-bold text-gray-900">My Listings</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                        <ul className="divide-y divide-gray-100">
                            {myListings.map((product) => (
                                <li key={product.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <img src={product.images[0]?.image || 'https://via.placeholder.com/100'} alt="" className="h-10 w-10 rounded-lg object-cover mr-4" />
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">{product.title}</div>
                                                <div className="text-xs text-gray-500 mt-0.5 capitalize">{product.product_type} • {product.condition}</div>
                                            </div>
                                        </div>
                                        <div className="text-sm font-bold text-gray-900">${product.price}</div>
                                    </div>
                                </li>
                            ))}
                            {myListings.length === 0 && (
                                <li className="px-6 py-8 text-center text-gray-500 italic">You haven't listed anything yet.</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
