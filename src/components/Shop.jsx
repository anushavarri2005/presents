import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Filter, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Assets
import blackStarNecklace from '../assets/black-star-necklace.jpg';
import bowNecklace from '../assets/bow-necklace.jpg';
import resinHeart from '../assets/resin_heart.jpg';
import heartLocketRedBlack from '../assets/heart_locket_red_black.jpg';
import silverBow from '../assets/silver_bow_charm.jpg';
import desiBangles from '../assets/desi_bangles.jpg';
import initialProducts from '../data/initialProducts';

import { useLocation } from 'react-router-dom';

const Shop = () => {
    const { addToCart } = useCart();
    const location = useLocation();

    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('All');
    const [categories, setCategories] = useState(['All']);

    const [favorites, setFavorites] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [showFavorites, setShowFavorites] = useState(false);

    useEffect(() => {
        if (location.state?.showFavorites) {
            setShowFavorites(true);
        }
    }, [location.state]);

    useEffect(() => {
        // Load Products
        const savedProducts = localStorage.getItem('youvi_shop_products');
        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        } else {
            setProducts(initialProducts);
            localStorage.setItem('youvi_shop_products', JSON.stringify(initialProducts));
        }

        // Load Categories
        const savedCats = localStorage.getItem('youvi_categories');
        if (savedCats) {
            setCategories(['All', ...JSON.parse(savedCats)]);
        } else {
            const initialCats = ['Necklaces', 'Charms', 'Resin Art', 'Lockets', 'Jewelry'];
            setCategories(['All', ...initialCats]);
            localStorage.setItem('youvi_categories', JSON.stringify(initialCats));
        }

        // Load Favorites
        const savedFavs = localStorage.getItem('youvi_favorites');
        if (savedFavs) {
            setFavorites(JSON.parse(savedFavs));
        }
        setIsLoaded(true);
    }, []);

    // Sync Favorites to Local Storage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('youvi_favorites', JSON.stringify(favorites));
        }
    }, [favorites, isLoaded]);

    const toggleFavorite = (e, productId) => {
        e.preventDefault();
        e.stopPropagation();

        const id = String(productId);
        setFavorites(prev => {
            if (prev.includes(id)) {
                return prev.filter(favId => favId !== id);
            } else {
                return [...prev, id];
            }
        });
    };



    // Filter Logic
    const filteredProducts = products.filter(product => {
        const matchesCategory = filter === 'All' || product.category === filter;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (product.tag && product.tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesFav = showFavorites ? favorites.includes(String(product.id)) : true;

        return matchesCategory && matchesSearch && matchesFav;
    });

    return (
        <section className="pt-32 pb-20 bg-[#fff0f5]/30 min-h-screen font-poppins">
            <div className="container mx-auto px-6">

                {/* Header & Search */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div className="max-w-xl">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-4xl md:text-6xl font-playfair font-bold text-accent-deep-brown mb-4"
                        >
                            The Collection
                        </motion.h1>
                        <p className="text-gray-500">
                            Discover our full range of handcrafted luxury gifts, designed with love and made to last forever.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="relative flex-grow md:flex-grow-0 md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white border border-gray-100 rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-soft-rose focus:border-transparent shadow-sm transition-all"
                            />
                        </div>
                        <button
                            onClick={() => setShowFavorites(!showFavorites)}
                            className={`px-6 py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm border ${showFavorites
                                ? 'bg-primary-soft-rose text-white border-primary-soft-rose'
                                : 'bg-white text-gray-500 border-gray-100 hover:border-primary-soft-rose hover:text-primary-soft-rose'
                                }`}
                        >
                            <Heart size={18} fill={showFavorites ? "currentColor" : "none"} />
                            <span>Favorites</span>
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${filter === cat
                                ? 'bg-accent-deep-brown text-white border-accent-deep-brown shadow-lg'
                                : 'bg-white text-gray-500 border-gray-100 hover:border-primary-soft-rose'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-white"
                        >
                            {/* Image Part */}
                            <div className="relative h-[320px] overflow-hidden">
                                {product.tag && (
                                    <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold text-accent-deep-brown rounded-full shadow-sm">
                                        {product.tag}
                                    </span>
                                )}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />

                                <button
                                    onClick={(e) => toggleFavorite(e, product.id)}
                                    className={`absolute top-4 right-4 z-20 p-2.5 rounded-full transition-all duration-300 transform ${favorites.includes(String(product.id))
                                        ? 'bg-primary-soft-rose text-white shadow-lg scale-100 hover:bg-pink-600 opacity-100'
                                        : 'bg-white/90 backdrop-blur-md text-gray-300 hover:text-primary-soft-rose scale-90 opacity-70 hover:opacity-100 hover:scale-100 hover:bg-white border border-gray-100'
                                        }`}
                                >
                                    <Heart size={18} fill={favorites.includes(String(product.id)) ? "currentColor" : "none"} />
                                </button>

                                {/* Action Bar */}
                                <div className="absolute inset-x-4 bottom-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="w-full bg-white/90 backdrop-blur-md text-accent-deep-brown py-3 rounded-2xl font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-accent-deep-brown hover:text-white transition-all shadow-lg"
                                    >
                                        <ShoppingBag size={14} />
                                        Add To Cart
                                    </button>
                                </div>
                            </div>

                            {/* Info Part */}
                            <div className="p-6">
                                <span className="text-[10px] uppercase tracking-[0.2em] text-primary-soft-rose font-bold mb-2 block">{product.category}</span>
                                <h3 className="font-playfair font-bold text-lg text-accent-deep-brown mb-1 truncate">{product.name}</h3>
                                <div className="text-accent-deep-brown font-bold text-xl">{product.price}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Shop;
