import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import Heart from 'lucide-react/dist/esm/icons/heart';


import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const { setIsCartOpen, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Custom Order', path: '/custom' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'About', path: '/about' },
    ];

    // const textColor = scrolled ? 'text-accent-deep-brown' : 'text-white'; // Removed as we are back to light theme

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-playfair font-bold text-accent-deep-brown tracking-wide transition-colors duration-300">
                    You.vi <span className="text-primary-soft-rose font-great-vibes text-3xl">Presents</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-accent-deep-brown hover:text-primary-soft-rose transition-colors duration-300 font-medium text-sm tracking-wide uppercase"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Icons */}
                <div className="hidden md:flex items-center space-x-6">
                    <button
                        onClick={() => navigate('/shop')}
                        className="text-accent-deep-brown hover:text-primary-soft-rose transition-colors duration-300"
                    >
                        <Search size={20} />
                    </button>
                    <button
                        onClick={() => navigate('/shop', { state: { showFavorites: true } })}
                        className="text-accent-deep-brown hover:text-primary-soft-rose transition-colors duration-300"
                    >
                        <Heart size={20} />
                    </button>
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative text-accent-deep-brown hover:text-primary-soft-rose transition-colors duration-300"
                    >
                        <ShoppingBag size={20} />
                        <span className="absolute -top-2 -right-2 bg-primary-soft-rose text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                            {cartCount}
                        </span>
                    </button>
                    <Link
                        to="/login"
                        className="text-[10px] font-bold tracking-widest uppercase py-2 px-4 border border-accent-deep-brown/20 rounded-full text-accent-deep-brown hover:bg-accent-deep-brown hover:text-white transition-all duration-300"
                    >
                        Admin
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-accent-deep-brown"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden absolute top-full left-0 w-full bg-bg-off-white flex flex-col items-center justify-center space-y-8 overflow-hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-2xl font-playfair text-accent-deep-brown hover:text-primary-soft-rose"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/login"
                            className="text-sm font-bold tracking-widest uppercase py-3 px-8 bg-accent-deep-brown text-white rounded-full mt-4"
                            onClick={() => setIsOpen(false)}
                        >
                            Admin Access
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
