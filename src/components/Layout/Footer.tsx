
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <Leaf className="h-6 w-6 text-brand-400" />
                            <span className="ml-2 text-xl font-bold">GreenSouth</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Connecting Karnataka's farmers directly to your table. 100% Organic, fresh, and sustainable.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-brand-400 transition-colors">Home</Link></li>
                            <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">Shop All</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-brand-400 transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-brand-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 text-brand-400 mr-2 mt-0.5" />
                                <span className="text-gray-400">123 Green Valley Road, Mysuru, Karnataka 570001</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-5 w-5 text-brand-400 mr-2" />
                                <span className="text-gray-400">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="h-5 w-5 text-brand-400 mr-2" />
                                <span className="text-gray-400">support@greensouth.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Social */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-600 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-600 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-600 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                        </div>
                        <div className="mt-6">
                            <p className="text-sm text-gray-500 mb-2">Subscribe to our newsletter</p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-brand-500 w-full"
                                />
                                <button className="bg-brand-600 px-4 py-2 rounded-r-md hover:bg-brand-700 transition-colors">
                                    Go
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} GreenSouth Agro E-Commerce. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
