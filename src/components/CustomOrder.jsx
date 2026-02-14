import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, MessageSquare, Send, CheckCircle2, Image as ImageIcon, X } from 'lucide-react';

const CustomOrder = () => {
    const [step, setStep] = useState(1);
    const [uploading, setUploading] = useState(false);
    const [images, setImages] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        idea: '',
    });

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setUploading(true);

        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImages(prev => [...prev, { id: Date.now() + Math.random(), url: reader.result, name: file.name }]);
                setUploading(false);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (id) => {
        setImages(images.filter(img => img.id !== id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(2); // Show success message
        // In a real app, you would send images and idea to a backend or email
        console.log("Order Submitted:", { ...formData, images });
    };

    return (
        <div className="pt-32 pb-20 bg-bg-off-white min-h-screen font-poppins">
            <div className="container mx-auto px-6 max-w-4xl">

                <header className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-playfair font-bold text-accent-deep-brown mb-6"
                    >
                        Custom Creations
                    </motion.h1>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Have a unique vision? Upload your reference images and describe your idea. We'll bring your custom handmade gift to life.
                    </p>
                </header>

                <AnimatePresence mode="wait">
                    {step === 1 ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-gray-100"
                        >
                            <form onSubmit={handleSubmit} className="space-y-10">
                                {/* Basic Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-accent-deep-brown uppercase tracking-widest ml-1">Your Name</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose transition-all"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-accent-deep-brown uppercase tracking-widest ml-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose transition-all"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* Idea Description */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-accent-deep-brown uppercase tracking-widest ml-1 flex items-center gap-2">
                                        <MessageSquare size={16} className="text-primary-soft-rose" />
                                        Describe Your Idea
                                    </label>
                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="Tell us about the colors, materials, and the story behind your custom request..."
                                        className="w-full bg-gray-50 border-none rounded-2xl p-6 focus:ring-2 focus:ring-primary-soft-rose transition-all resize-none"
                                        value={formData.idea}
                                        onChange={e => setFormData({ ...formData, idea: e.target.value })}
                                    />
                                </div>

                                {/* Image Upload */}
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-accent-deep-brown uppercase tracking-widest ml-1 flex items-center gap-2">
                                        <ImageIcon size={16} className="text-primary-soft-rose" />
                                        Reference Images
                                    </label>

                                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                                        {/* Upload Button */}
                                        <label className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-primary-soft-rose hover:bg-pink-50 transition-all group">
                                            <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
                                            <Upload className="text-gray-300 group-hover:text-primary-soft-rose mb-2" size={24} />
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Upload</span>
                                        </label>

                                        {/* Image Previews */}
                                        {images.map(img => (
                                            <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden border group">
                                                <img src={img.url} className="w-full h-full object-cover" alt="Preview" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(img.id)}
                                                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}

                                        {uploading && (
                                            <div className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center">
                                                <div className="w-6 h-6 border-2 border-primary-soft-rose border-t-transparent rounded-full animate-spin" />
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-gray-400 italic font-medium">Please upload at least one image to help us understand your vision.</p>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-5 bg-accent-deep-brown text-white rounded-2xl font-bold tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-all shadow-2xl group"
                                >
                                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    Send Custom Request
                                </button>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-[40px] shadow-2xl p-12 text-center"
                        >
                            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 className="text-3xl font-playfair font-bold text-accent-deep-brown mb-4">Request Received!</h2>
                            <p className="text-gray-500 mb-8 max-w-md mx-auto">
                                Thank you, {formData.name}! We've received your ideas and reference images. Our team will review them and get back to you at {formData.email} within 24 hours.
                            </p>
                            <button
                                onClick={() => { setStep(1); setImages([]); setFormData({ name: '', email: '', idea: '' }) }}
                                className="px-10 py-4 border-2 border-accent-deep-brown text-accent-deep-brown rounded-full font-bold hover:bg-accent-deep-brown hover:text-white transition-all"
                            >
                                Send Another Request
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CustomOrder;
