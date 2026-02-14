import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Heart } from 'lucide-react';
import heartLocketRedBlack from '../assets/heart_locket_red_black.jpg';
import heartLocketWord from '../assets/heart_locket_word.jpg';
import silverBow from '../assets/silver_bow_charm.jpg';
import blackStar from '../assets/black_star_charm.jpg';
import pandaArt from '../assets/panda_art.jpg';

const Gallery = () => {
    const [images, setImages] = React.useState([]);
    const [favorites, setFavorites] = React.useState([]);

    React.useEffect(() => {
        const saved = localStorage.getItem('youvi_gallery');
        if (saved) {
            setImages(JSON.parse(saved));
        } else {
            // Fallback if local storage is cleared and admin hasn't visited
            const starters = [
                { id: 's1', url: heartLocketRedBlack, name: 'Red & Black Heart Lockets' },
                { id: 's2', url: heartLocketWord, name: 'Vintage Heart Locket with Text' },
                { id: 's3', url: silverBow, name: 'Silver Bow Charms' },
                { id: 's4', url: blackStar, name: 'Black Star Charms' },
                { id: 's5', url: pandaArt, name: 'Handmade Panda Paper Art' },
            ];
            setImages(starters);
        }

        const savedFavs = localStorage.getItem('youvi_gallery_favorites');
        if (savedFavs) setFavorites(JSON.parse(savedFavs));
    }, []);

    const toggleFavorite = (e, id) => {
        e.preventDefault();
        e.stopPropagation();

        const itemId = String(id);
        const updatedFavs = favorites.includes(itemId)
            ? favorites.filter(fav => fav !== itemId)
            : [...favorites, itemId];

        setFavorites(updatedFavs);
        localStorage.setItem('youvi_gallery_favorites', JSON.stringify(updatedFavs));
    };

    return (
        <section className="pt-32 pb-20 min-h-screen bg-bg-off-white">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-playfair font-bold text-accent-deep-brown mb-4"
                    >
                        Our Gallery
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-gray-500 max-w-2xl mx-auto font-poppins"
                    >
                        A glimpse into our world of handmade wonders. Follow us on Instagram for daily updates beneath the stars.
                    </motion.p>
                </div>

                {/* Gallery Grid (Masonry-like using columns) */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((item, index) => (
                        <motion.div
                            key={item.id || index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: (index % 5) * 0.1 }}
                            className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                        >
                            <img
                                src={item.url || item.src}
                                alt={item.name || item.alt}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                <button
                                    onClick={(e) => toggleFavorite(e, item.id || index)}
                                    className={`p-3 rounded-full transition-all transform hover:scale-110 ${favorites.includes(String(item.id || index))
                                            ? 'bg-primary-soft-rose text-white shadow-lg'
                                            : 'bg-white/20 backdrop-blur-md text-white hover:bg-primary-soft-rose hover:text-white'
                                        }`}
                                >
                                    <Heart size={20} fill={favorites.includes(String(item.id || index)) ? "currentColor" : "none"} />
                                </button>
                                <button className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-primary-soft-rose hover:text-white transition-all transform hover:scale-110">
                                    <Instagram size={20} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Instagram Call to Action */}
                <div className="mt-20 text-center">
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-accent-deep-brown text-accent-deep-brown font-medium rounded-full hover:bg-accent-deep-brown hover:text-white transition-all duration-300"
                    >
                        <Instagram size={18} />
                        <span>Follow @You.vi_Presents</span>
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Gallery;
