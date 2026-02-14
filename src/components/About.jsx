import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Users } from 'lucide-react';
import bouquetBg from '../assets/backgrounds/custom_bg_bouquet.webp';
import resinHeart from '../assets/resin_heart.jpg';

const About = () => {
    return (
        <div className="pt-24 bg-bg-off-white font-poppins overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <img
                    src={bouquetBg}
                    alt="About You.vi"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f5]/80 via-transparent to-bg-off-white" />

                <div className="relative z-10 text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-playfair font-bold text-accent-deep-brown mb-6"
                    >
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto italic font-light"
                    >
                        "Turning fleeting moments into forever keepsakes, one handmade creation at a time."
                    </motion.p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl md:text-4xl font-playfair font-bold text-accent-deep-brown">
                            Where Passion Meets Craft
                        </h2>
                        <div className="w-20 h-1 bg-primary-soft-rose" />
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Founded in 2024, <span className="text-accent-deep-brown font-bold italic">You.vi Presents</span> was born out of a simple belief: that the most meaningful gifts are the ones made with intention. Starting as a small studio dedicated to resin preservation, we've grown into a home for all things luxurious and handmade.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Every petal we preserve, every bead we string, and every detail we polish is a testament to our dedication to quality. We don't just sell products; we offer a way to hold onto feelings that words often fail to capture.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div className="space-y-2">
                                <h4 className="text-4xl font-bold text-primary-soft-rose font-playfair">100%</h4>
                                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Handmade</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-4xl font-bold text-primary-soft-rose font-playfair">500+</h4>
                                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Happy Hearts</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative rounded-[40px] overflow-hidden shadow-2xl z-10 border-8 border-white">
                            <img src={resinHeart} alt="Craftsmanship" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-soft-rose/20 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-accent-soft-gold/20 rounded-full blur-3xl" />
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-accent-deep-brown text-white relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-4">The You.vi Promise</h2>
                        <div className="h-1 w-20 bg-primary-soft-rose mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: <Heart className="text-primary-soft-rose" />,
                                title: "Made with Love",
                                desc: "Every piece is carefully crafted by hand, ensuring that no two items are ever exactly the same."
                            },
                            {
                                icon: <Sparkles className="text-accent-soft-gold" />,
                                title: "Luxury Aesthetics",
                                desc: "We combine handmade warmth with a futuristic, luxurious aesthetic that stands out in any collection."
                            },
                            {
                                icon: <ShieldCheck className="text-green-400" />,
                                title: "Quality First",
                                desc: "Only the finest materials and preservation techniques are used to ensure your memories last a lifetime."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-white/5 backdrop-blur-md p-8 rounded-[32px] border border-white/10 text-center space-y-4"
                            >
                                <div className="p-4 bg-white/10 w-fit mx-auto rounded-2xl mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-playfair font-bold">{item.title}</h3>
                                <p className="text-gray-400 font-light">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Decorative BG pattern */}
                <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 0 L100 100 M100 0 L0 100" stroke="white" strokeWidth="0.1" />
                    </svg>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl font-playfair font-bold text-accent-deep-brown">Join Our Journey</h2>
                    <p className="text-gray-500 text-lg">
                        Stay updated with our latest collections and custom releases. Follow us on our creative path.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-12 py-4 bg-primary-soft-rose text-accent-deep-brown font-bold rounded-full hover:shadow-2xl transition-all">
                            Explore Collection
                        </button>
                        <button className="px-12 py-4 border border-accent-deep-brown text-accent-deep-brown font-bold rounded-full hover:bg-accent-deep-brown hover:text-white transition-all">
                            Custom Requests
                        </button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
