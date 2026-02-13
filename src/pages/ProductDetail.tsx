import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, ArrowLeft, Truck, ShieldCheck } from 'lucide-react';
import Button from '../components/UI/Button';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find(p => p.id === id);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
                <Link to="/catalog">
                    <Button className="mt-4">Back to Catalog</Button>
                </Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Could add toast notification here
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/catalog" className="inline-flex items-center text-gray-500 hover:text-brand-600 mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to Catalog
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Product Image */}
                <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-square">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-brand-600 bg-brand-50 px-2 py-1 rounded">
                            {product.category}
                        </span>
                        <div className="flex items-center text-yellow-400">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="text-gray-600 text-sm ml-1 font-medium">{product.rating} ({product.reviews} reviews)</span>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="text-3xl font-bold text-brand-700 mb-8">₹{product.price}</div>

                    <div className="space-y-6 border-t border-gray-100 pt-6">
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700 font-medium">Quantity:</span>
                            <div className="flex items-center border border-gray-300 rounded-md">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="p-2 text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-l-md"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>
                                <span className="px-4 py-2 font-medium text-gray-900 w-12 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="p-2 text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-r-md"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                            </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Truck className="h-5 w-5 text-brand-500" />
                                <span>Next Day Delivery</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <ShieldCheck className="h-5 w-5 text-brand-500" />
                                <span>Quality Guarantee</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
