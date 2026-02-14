
import React from 'react';
import { Instagram, Send, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    const [settings, setSettings] = React.useState({
        phone: '+91 98765 43210',
        email: 'hello@youvipresents.com'
    });

    React.useEffect(() => {
        const saved = localStorage.getItem('youvi_settings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    return (
        <footer className="bg-accent-deep-brown text-white pt-16 pb-8 font-poppins text-sm leading-relaxed">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* Brand Column */}
                <div className="md:col-span-1 space-y-4">
                    <h3 className="text-2xl font-playfair font-bold text-primary-soft-rose">You.vi Presents</h3>
                    <p className="text-gray-300">
                        Handmade with love, customized for your special moments. Every piece tells a unique story.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-colors">
                            <Send size={20} />
                        </a>
                        <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-colors">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-playfair font-bold text-primary-soft-rose mb-6">Explore</h4>
                    <ul className="space-y-3">
                        <li><a href="/shop" className="hover:text-primary-soft-rose transition-colors">Shop All</a></li>
                        <li><a href="/custom" className="hover:text-primary-soft-rose transition-colors">Custom Orders</a></li>
                        <li><a href="/about" className="hover:text-primary-soft-rose transition-colors">Our Story</a></li>
                        <li><a href="/gallery" className="hover:text-primary-soft-rose transition-colors">Gallery</a></li>
                    </ul>
                </div>

                {/* Customer Care */}
                <div>
                    <h4 className="text-lg font-playfair font-bold text-primary-soft-rose mb-6">Help</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary-soft-rose transition-colors">FAQs</a></li>
                        <li><a href="#" className="hover:text-primary-soft-rose transition-colors">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-primary-soft-rose transition-colors">Care Instructions</a></li>
                        <li><a href="#" className="hover:text-primary-soft-rose transition-colors">Contact Us</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-lg font-playfair font-bold text-primary-soft-rose mb-6">Contact</h4>
                    <ul className="space-y-4 text-gray-300">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="mt-1 text-primary-soft-rose" />
                            <span>123 Art Avenue, Craft City<br />Create State, 500001</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-primary-soft-rose" />
                            <span>{settings.phone}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-primary-soft-rose" />
                            <span>{settings.email}</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 mt-16 pt-8 text-center text-xs text-gray-500">
                <p>&copy; {new Date().getFullYear()} You.vi Presents. All rights reserved. Designed with ❤️.</p>
                <div className="mt-2">
                    <a href="/login" className="hover:text-primary-soft-rose transition-colors opacity-40 hover:opacity-100">Admin Login</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
