import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Filter } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const Marketplace = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all'); // all, sell, rent

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('products/');
            setProducts(response.data);
        } catch (error) {
            console.error('Failed to fetch products', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'all' || product.product_type === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 space-y-4 md:space-y-0">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Marketplace</h1>
                    <p className="mt-2 text-lg text-gray-500">Discover items from your campus community.</p>
                </div>

                <div className="flex space-x-4 w-full md:w-auto bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                    <div className="relative flex-grow md:flex-grow-0">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-2.5 border-none rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all sm:text-sm"
                            placeholder="Search items..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="block w-full pl-10 pr-8 py-2.5 text-base border-none bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white rounded-xl sm:text-sm appearance-none cursor-pointer"
                        >
                            <option value="all">All Items</option>
                            <option value="sell">For Sale</option>
                            <option value="rent">For Rent</option>
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <Link key={product.id} to={`/products/${product.id}`} className="group">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-100 xl:aspect-w-7 xl:aspect-h-8 relative">
                                    <img
                                        src={product.images[0]?.image || 'https://via.placeholder.com/300'}
                                        alt={product.title}
                                        className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 flex flex-col items-end space-y-2">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm ${product.product_type === 'sell' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {product.product_type === 'sell' ? 'Buy' : 'Rent'}
                                        </span>
                                        {user && product.seller === user.id && (
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm bg-purple-100 text-purple-700">
                                                My Listing
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">{product.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4 capitalize flex items-center">
                                        <span className={`w-2 h-2 rounded-full mr-2 ${product.condition === 'new' ? 'bg-green-400' : 'bg-yellow-400'}`}></span>
                                        {product.condition} Condition
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <p className="text-2xl font-extrabold text-gray-900">
                                            ${product.price}
                                            {product.product_type === 'rent' && <span className="text-sm text-gray-400 font-medium">/day</span>}
                                        </p>
                                        <span className="text-xs text-gray-400 font-medium">View Details →</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Marketplace;
