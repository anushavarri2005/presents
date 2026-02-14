
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import blackStarNecklace from '../assets/black-star-necklace.jpg';
import bowNecklace from '../assets/bow-necklace.jpg';
import resinHeart from '../assets/resin_heart.jpg';



const FeaturedCollection = () => {
    const { addToCart } = useCart();
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem('youvi_shop_products');
        if (saved) {
            const allProducts = JSON.parse(saved);
            // Show first 3 products as "Featured"
            setFeaturedProducts(allProducts.slice(0, 3));
        } else {
            // Initial fallback
            const initialData = [
                { id: 1, name: "Midnight Star Necklace", price: "₹ 599", image: blackStarNecklace, tag: "Best Seller", description: "Elegant handmade star charm on a delicate black chain." },
                { id: 2, name: "Vintage Bow Charm", price: "₹ 449", image: bowNecklace, tag: "New Arrival", description: "Classic vintage-style bow pendant for a timeless look." },
                { id: 3, name: "Preserved Rose Resin Art", price: "₹ 899", image: resinHeart, tag: "Custom Order", description: "Real flowers preserved in crystal clear resin heart." }
            ];
            setFeaturedProducts(initialData);
        }
    }, []);
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-playfair font-bold text-accent-deep-brown mb-4"
                    >
                        Signature Creations
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="h-[2px] bg-primary-soft-rose mx-auto mb-6"
                    />
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gray-500 max-w-2xl mx-auto font-poppins"
                    >
                        Explore our handpicked selection of most loved items, crafted with passion and attention to detail.
                    </motion.p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {featuredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="group relative bg-bg-off-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            {/* Image Container */}
                            <div className="relative h-[400px] overflow-hidden">
                                {product.tag && (
                                    <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-4 py-1 text-xs uppercase tracking-widest font-medium text-accent-deep-brown rounded-full shadow-sm">
                                        {product.tag}
                                    </span>
                                )}
                                <button className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0 duration-300">
                                    <Heart size={18} />
                                </button>

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                />

                                {/* Quick Add Overlay */}
                                <div className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-md p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-center">
                                    <button className="text-sm font-medium text-accent-deep-brown hover:text-primary-soft-rose transition-colors uppercase tracking-wider">
                                        Quick View
                                    </button>
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="p-2 bg-accent-deep-brown text-white rounded-full hover:bg-primary-soft-rose transition-colors"
                                    >
                                        <ShoppingBag size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-playfair font-semibold text-accent-deep-brown mb-2 group-hover:text-primary-soft-rose transition-colors">
                                    {product.name}
                                </h3>
                                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                                <div className="flex justify-center items-center gap-2">
                                    <span className="text-lg font-bold text-accent-deep-brown">{product.price}</span>
                                    <div className="flex text-yellow-500 text-xs">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={12} fill="currentColor" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-16">
                    <Link
                        to="/shop"
                        className="inline-block border border-accent-deep-brown px-10 py-3 text-accent-deep-brown hover:bg-accent-deep-brown hover:text-white transition-all duration-300 uppercase tracking-widest text-sm font-medium rounded-full"
                    >
                        View Full Collection
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default FeaturedCollection;
