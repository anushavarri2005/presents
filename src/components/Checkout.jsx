import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';

const Checkout = () => {
    const { cart, cartTotal, setCart } = useCart();
    const navigate = useNavigate();

    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        pincode: '',
    });

    const handleNext = () => {
        if (step < 2) setStep(step + 1);
        else handlePayment();
    };

    const handlePayment = () => {
        setLoading(true);
        // Simulate payment processing
        setTimeout(() => {
            const newOrder = {
                id: `ORD-${Date.now().toString().slice(-6)}`,
                date: new Date().toISOString(),
                customer: formData,
                items: cart,
                total: cartTotal,
                status: 'Received', // Initial status
            };

            const existingOrders = JSON.parse(localStorage.getItem('youvi_orders') || '[]');
            localStorage.setItem('youvi_orders', JSON.stringify([newOrder, ...existingOrders]));

            setLoading(false);
            setStep(3);
            localStorage.removeItem('youvi_cart'); // Clear cart data
            setCart([]); // Clear context state
        }, 2500);
    };

    if (cart.length === 0 && step !== 3) {
        return (
            <div className="pt-40 pb-20 text-center container mx-auto px-6">
                <h2 className="text-3xl font-playfair font-bold mb-6 text-accent-deep-brown">Your cart is empty</h2>
                <button onClick={() => navigate('/shop')} className="px-10 py-4 bg-accent-deep-brown text-white rounded-full">
                    Go to Shop
                </button>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-gray-50 font-poppins pb-20">
            <div className="container mx-auto px-6 max-w-6xl">

                {/* Stepper Header */}
                <div className="flex items-center justify-center mb-12 pt-10">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-accent-deep-brown text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
                        <div className={`h-1 w-12 md:w-20 ${step >= 2 ? 'bg-accent-deep-brown' : 'bg-gray-200'}`} />
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-accent-deep-brown text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
                        <div className={`h-1 w-12 md:w-20 ${step >= 3 ? 'bg-accent-deep-brown' : 'bg-gray-200'}`} />
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-accent-deep-brown text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 3 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20 bg-white rounded-[40px] shadow-xl p-10 max-w-2xl mx-auto"
                        >
                            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 className="text-4xl font-playfair font-bold text-accent-deep-brown mb-4">Order Confirmed!</h2>
                            <p className="text-gray-500 mb-10">Thank you for your purchase. We've sent a confirmation email to {formData.email}. Your memory is now in our hands.</p>
                            <button
                                onClick={() => navigate('/')}
                                className="px-10 py-4 bg-accent-deep-brown text-white rounded-full font-bold hover:shadow-2xl transition-all"
                            >
                                Back to Home
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* Form Side */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="lg:col-span-7 bg-white rounded-[40px] shadow-xl p-8 md:p-12"
                            >
                                {step === 1 ? (
                                    <div className="space-y-8">
                                        <h3 className="text-2xl font-playfair font-bold flex items-center gap-3">
                                            <Truck className="text-primary-soft-rose" size={24} />
                                            Shipping Information
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <input
                                                type="text" placeholder="First Name"
                                                className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                                value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                            />
                                            <input
                                                type="text" placeholder="Last Name"
                                                className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                                value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                            />
                                        </div>
                                        <input
                                            type="email" placeholder="Email Address"
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                            value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                        <input
                                            type="text" placeholder="Shipping Address"
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                            value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })}
                                        />
                                        <div className="grid grid-cols-2 gap-6">
                                            <input
                                                type="text" placeholder="City"
                                                className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                            />
                                            <input
                                                type="text" placeholder="Pincode"
                                                className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-8">
                                        <h3 className="text-2xl font-playfair font-bold flex items-center gap-3">
                                            <CreditCard className="text-primary-soft-rose" size={24} />
                                            Payment Details
                                        </h3>
                                        <div className="p-6 bg-[#fff0f5]/50 rounded-3xl border border-primary-soft-rose/20 mb-8">
                                            <p className="text-sm text-gray-600 mb-4 font-medium flex items-center gap-2">
                                                <ShieldCheck size={16} className="text-primary-soft-rose" />
                                                Secure Payment Simulation
                                            </p>
                                            <div className="space-y-4">
                                                <input type="text" placeholder="Cardholder Name" className="w-full bg-white border-none rounded-xl p-4 shadow-sm" />
                                                <div className="relative">
                                                    <input type="text" placeholder="Card Number" className="w-full bg-white border-none rounded-xl p-4 shadow-sm pr-12" />
                                                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <input type="text" placeholder="MM/YY" className="w-full bg-white border-none rounded-xl p-4 shadow-sm" />
                                                    <input type="text" placeholder="CVC" className="w-full bg-white border-none rounded-xl p-4 shadow-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-4 pt-10 mt-10 border-t items-center justify-between">
                                    {step > 1 && (
                                        <button
                                            onClick={() => setStep(step - 1)}
                                            className="text-gray-400 hover:text-accent-deep-brown flex items-center gap-2 font-medium"
                                        >
                                            <ArrowLeft size={18} />
                                            Back
                                        </button>
                                    )}
                                    <button
                                        onClick={handleNext}
                                        disabled={loading}
                                        className="ml-auto px-12 py-4 bg-accent-deep-brown text-white rounded-full font-bold tracking-widest hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-all shadow-xl flex items-center gap-3 disabled:bg-gray-300"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="animate-spin" size={20} />
                                                PROCESSING...
                                            </>
                                        ) : (
                                            step === 1 ? 'CONTINUE TO PAYMENT' : 'PLACE ORDER NOW'
                                        )}
                                    </button>
                                </div>
                            </motion.div>

                            {/* Summary Side */}
                            <div className="lg:col-span-5 space-y-6">
                                <div className="bg-white rounded-[40px] shadow-lg p-8">
                                    <h3 className="text-xl font-playfair font-bold mb-6 text-accent-deep-brown">Order Summary</h3>
                                    <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                                        {cart.map((item) => (
                                            <div key={item.id} className="flex gap-4 items-center">
                                                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-grow">
                                                    <h4 className="text-sm font-bold text-accent-deep-brown truncate">{item.name}</h4>
                                                    <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                                                </div>
                                                <div className="text-sm font-bold text-accent-deep-brown">{item.price}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t pt-6 space-y-3">
                                        <div className="flex justify-between text-gray-500 text-sm">
                                            <span>Subtotal</span>
                                            <span className="font-medium text-accent-deep-brown italic font-playfair text-xl">₹ {cartTotal.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-500 text-sm">
                                            <span>Shipping</span>
                                            <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">Free</span>
                                        </div>
                                        <div className="flex justify-between items-center text-accent-deep-brown pt-2 border-t mt-4">
                                            <span className="font-bold">Total Payable</span>
                                            <span className="text-3xl font-playfair font-bold">₹ {cartTotal.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-accent-deep-brown text-white/80 p-6 rounded-[32px] text-xs leading-relaxed">
                                    <p className="flex items-start gap-3">
                                        <ShieldCheck className="text-primary-soft-rose shrink-0" size={16} />
                                        Your order is protected by our luxury guarantee. If your handmade gift isn't perfect, we'll make it right.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Checkout;
