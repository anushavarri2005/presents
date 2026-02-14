import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import blackStarNecklace from '../assets/black-star-necklace.jpg';
import Heart from 'lucide-react/dist/esm/icons/heart';
import resinHeart from '../assets/backgrounds/custom_float_resin.webp';

const Hero = () => {
    return (
        <section className="relative min-h-screen bg-[#fff0f5] flex items-center justify-center p-4 md:p-12 overflow-hidden">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">

                {/* Left Side: Static Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hidden md:block md:col-span-3 lg:col-span-3"
                >
                    <div className="relative rounded-[30px] overflow-hidden shadow-xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                        <img
                            src={blackStarNecklace}
                            alt="Handmade Star/Black Necklace"
                            className="w-full h-[400px] object-cover"
                        />
                    </div>
                </motion.div>

                {/* Center Content */}
                <div className="col-span-1 md:col-span-6 lg:col-span-6 text-center z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-playfair leading-tight text-accent-deep-brown mb-6"
                    >
                        Handmade Gifts That Hold <br />
                        <span className="text-primary-soft-rose font-great-vibes italic text-5xl md:text-7xl relative inline-block">
                            Feelings
                            <svg className="absolute -bottom-2 w-full h-3 text-accent-soft-gold opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                        , Not Just Memories.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg text-gray-600 font-light font-poppins max-w-xl mx-auto mb-10"
                    >
                        Beautiful customized handmade creations designed to turn your special moments into
                        <span className="font-semibold text-accent-deep-brown"> unforgettable surprises.</span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link
                            to="/shop"
                            className="px-10 py-4 bg-accent-deep-brown text-white font-medium tracking-wider rounded-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 min-w-[180px]"
                        >
                            Shop Now
                        </Link>

                        <Link
                            to="/custom"
                            className="px-10 py-4 bg-white border border-accent-deep-brown text-accent-deep-brown font-medium tracking-wider rounded-full hover:bg-gray-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 min-w-[180px] justify-center"
                        >
                            <span>Create Custom Gift</span>
                            <Heart size={18} className="text-primary-soft-rose" />
                        </Link>
                    </motion.div>
                </div>

                {/* Right Side: Static Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hidden md:block md:col-span-3 lg:col-span-3"
                >
                    <div className="relative rounded-[30px] overflow-hidden shadow-xl transform rotate-[2deg] hover:rotate-0 transition-transform duration-500">
                        <img
                            src={resinHeart}
                            alt="Handmade Resin Art"
                            className="w-full h-[400px] object-cover"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator (Dark) */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-accent-deep-brown/40"
            >
                <div className="w-[1px] h-12 bg-accent-deep-brown/20 mx-auto" />
            </motion.div>
        </section>
    );
};

export default Hero;
