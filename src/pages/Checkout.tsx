import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { useCart } from '../context/CartContext';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartTotal, clearCart } = useCart();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: 'Karnataka',
        pincode: '',
        paymentMethod: 'upi'
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
        if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid Email is required';
        if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Valid 10-digit Phone Number is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Valid 6-digit Pincode is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            // Simulate API call
            setTimeout(() => {
                clearCart();
                navigate('/success');
            }, 1500);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Secure Checkout</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <span className="font-medium text-gray-700">Order Total</span>
                    <span className="text-xl font-bold text-brand-700">₹{cartTotal}</span>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Shipping Details */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4 flex items-center">
                            <span className="bg-brand-100 text-brand-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">1</span>
                            Shipping Details
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                id="fullName"
                                name="fullName"
                                label="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                                error={errors.fullName}
                            />
                            <Input
                                id="phone"
                                name="phone"
                                label="Phone Number"
                                placeholder="10-digit mobile number"
                                value={formData.phone}
                                onChange={handleChange}
                                error={errors.phone}
                            />
                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                type="email"
                                className="md:col-span-2"
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                            />
                            <Input
                                id="address"
                                name="address"
                                label="Address"
                                className="md:col-span-2"
                                value={formData.address}
                                onChange={handleChange}
                                error={errors.address}
                            />
                            <Input
                                id="city"
                                name="city"
                                label="City"
                                value={formData.city}
                                onChange={handleChange}
                                error={errors.city}
                            />
                            <div className="flex flex-col">
                                <label htmlFor="state" className="mb-1 text-sm font-medium text-gray-700">State</label>
                                <select
                                    id="state"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                                >
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Tamil Nadu">Tamil Nadu</option>
                                    <option value="Kerala">Kerala</option>
                                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                                    <option value="Telangana">Telangana</option>
                                </select>
                            </div>
                            <Input
                                id="pincode"
                                name="pincode"
                                label="Pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                error={errors.pincode}
                            />
                        </div>
                    </div>

                    <div className="border-t border-gray-100 my-6"></div>

                    {/* Payment Section */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4 flex items-center">
                            <span className="bg-brand-100 text-brand-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">2</span>
                            Secure Payment
                        </h2>

                        <div className="space-y-3">
                            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors border-brand-500 ring-1 ring-brand-500 bg-brand-50">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="upi"
                                    checked={formData.paymentMethod === 'upi'}
                                    onChange={handleChange}
                                    className="text-brand-600 focus:ring-brand-500"
                                />
                                <div className="ml-3 flex-1 flex justify-between items-center">
                                    <span className="font-medium text-gray-900">UPI (GPay, PhonePe, Paytm)</span>
                                    <div className="flex space-x-2">
                                        <div className="h-6 w-10 bg-gray-200 rounded animate-pulse"></div>
                                        <div className="h-6 w-10 bg-gray-200 rounded animate-pulse"></div>
                                    </div>
                                </div>
                            </label>

                            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors border-gray-200">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    checked={formData.paymentMethod === 'card'}
                                    onChange={handleChange}
                                    className="text-brand-600 focus:ring-brand-500"
                                />
                                <div className="ml-3 flex-1 flex justify-between items-center">
                                    <span className="font-medium text-gray-900">Credit / Debit Card</span>
                                    <div className="flex space-x-2">
                                        <div className="h-6 w-10 bg-gray-200 rounded animate-pulse"></div>
                                        <div className="h-6 w-10 bg-gray-200 rounded animate-pulse"></div>
                                    </div>
                                </div>
                            </label>

                            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors border-gray-200">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cod"
                                    checked={formData.paymentMethod === 'cod'}
                                    onChange={handleChange}
                                    className="text-brand-600 focus:ring-brand-500"
                                />
                                <div className="ml-3">
                                    <span className="font-medium text-gray-900">Cash on Delivery</span>
                                </div>
                            </label>
                        </div>

                        <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                            <Lock className="h-4 w-4 mr-1" />
                            Your payment information is encrypted and secure.
                        </div>
                    </div>

                    <Button type="submit" fullWidth size="lg" className="mt-6">
                        Place Order
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
