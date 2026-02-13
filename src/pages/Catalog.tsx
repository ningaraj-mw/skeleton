import { useState } from 'react';
import { Filter } from 'lucide-react';
import ProductCard from '../components/UI/ProductCard';
import { products } from '../data/products';
import Button from '../components/UI/Button';

const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Fertilizers'];

const Catalog = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showFilters, setShowFilters] = useState(false);

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
                    <p className="text-gray-600 mt-1">Fresh from the farm, direct to your doorstep.</p>
                </div>

                {/* Mobile Filter Toggle */}
                <div className="md:hidden w-full">
                    <Button
                        variant="outline"
                        fullWidth
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center justify-center gap-2"
                    >
                        <Filter className="h-4 w-4" /> Filters
                    </Button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className={`w-full md:w-64 space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Categories</h3>
                        <div className="space-y-2">
                            {categories.map(category => (
                                <label key={category} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={selectedCategory === category}
                                        onChange={() => setSelectedCategory(category)}
                                        className="text-brand-600 focus:ring-brand-500 h-4 w-4 border-gray-300"
                                    />
                                    <span className={selectedCategory === category ? 'text-brand-700 font-medium' : 'text-gray-600'}>
                                        {category}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-3">Price Range</h3>
                        <div className="flex items-center space-x-2">
                            <input
                                type="number"
                                placeholder="Min"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                            <span className="text-gray-400">-</span>
                            <input
                                type="number"
                                placeholder="Max"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                        </div>
                        <Button size="sm" variant="secondary" className="mt-2 w-full">Apply</Button>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    name={product.name}
                                    price={product.price}
                                    image={product.image}
                                    category={product.category}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No products found in this category.</p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => setSelectedCategory('All')}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Catalog;
