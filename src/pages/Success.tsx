import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import Button from '../components/UI/Button';
import Confetti from 'react-confetti';

const Success = () => {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 text-center">
            <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={200} />

            <div className="bg-green-100 p-6 rounded-full mb-6 animate-bounce">
                <CheckCircle className="h-16 w-16 text-green-600" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
            <p className="text-xl text-gray-600 max-w-lg mb-8">
                Thank you for supporting local farmers. Your order has been confirmed and will be shipped shortly.
            </p>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-md w-full mb-8">
                <div className="flex items-center justify-center mb-4">
                    <Package className="h-8 w-8 text-brand-500 mr-2" />
                    <span className="font-semibold text-lg text-gray-800">Order #GRN-{Math.floor(Math.random() * 10000)}</span>
                </div>
                <p className="text-sm text-gray-500">
                    A confirmation email has been sent to your registered email address.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/">
                    <Button variant="outline">Back to Home</Button>
                </Link>
                <Link to="/catalog">
                    <Button>
                        Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Success;
