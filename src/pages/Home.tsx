
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import Button from '../components/UI/Button';
import ProductCard from '../components/UI/ProductCard';
import { products } from '../data/products';

const Home = () => {
    const featuredProducts = products.filter(p => p.featured);

    return (
        <div className="space-y-12 pb-12">
            {/* Hero Section */}
            <section className="relative bg-brand-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&q=80&w=1600"
                        alt="Farm background"
                        className="w-full h-full object-cover opacity-20"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
                        Fresh from the Farm, <br className="hidden md:block" />
                        Straight to Your Table.
                    </h1>
                    <p className="text-lg md:text-xl text-brand-100 max-w-2xl mb-8">
                        Supporting local farmers while bringing you the freshest organic produce.
                        Sustainable, ethical, and delicious.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/catalog">
                            <Button size="lg" className="w-full sm:w-auto">
                                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link to="/about">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white/10">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Proposition */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-brand-100 text-brand-600 mb-4">
                            <Leaf className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">100% Organic</h3>
                        <p className="text-gray-600">Certified organic produce containing no harmful pesticides or chemicals.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-brand-100 text-brand-600 mb-4">
                            <Truck className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
                        <p className="text-gray-600">Fresh from the farm to your doorstep within 24 hours.</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-brand-100 text-brand-600 mb-4">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Fair Trade</h3>
                        <p className="text-gray-600">We ensure farmers get paid fairly for their hard work.</p>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Products</h2>
                    <Link to="/catalog" className="text-brand-600 font-medium hover:text-brand-700 flex items-center">
                        View All <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredProducts.map(product => (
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
            </section>
        </div>
    );
};

export default Home;
