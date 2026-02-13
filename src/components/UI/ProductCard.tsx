import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Button from './Button';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, category }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 dark:border-gray-200 hover:shadow-md transition-shadow group">
            <Link to={`/product/${id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-600">
                    {category}
                </div>
            </Link>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
                    <Link to={`/product/${id}`}>{name}</Link>
                </h3>
                <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-bold text-brand-700">₹{price}</span>
                    <Button size="sm" variant="secondary" className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
                        <ShoppingCart className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
