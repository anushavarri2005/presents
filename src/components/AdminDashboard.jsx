import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Upload, Trash2, LogOut, Image as ImageIcon,
    Plus, CheckCircle, AlertCircle, ShoppingBag, Edit3, X, Filter, Settings, Phone, Mail
} from 'lucide-react';
import initialProducts from '../data/initialProducts';
import heartLocketRedBlack from '../assets/heart_locket_red_black.jpg';
import heartLocketWord from '../assets/heart_locket_word.jpg';
import silverBow from '../assets/silver_bow_charm.jpg';
import blackStar from '../assets/black_star_charm.jpg';
import pandaArt from '../assets/panda_art.jpg';

const starterGallery = [
    { id: 's1', url: heartLocketRedBlack, name: 'Red & Black Heart Lockets' },
    { id: 's2', url: heartLocketWord, name: 'Vintage Heart Locket with Text' },
    { id: 's3', url: silverBow, name: 'Silver Bow Charms' },
    { id: 's4', url: blackStar, name: 'Black Star Charms' },
    { id: 's5', url: pandaArt, name: 'Handmade Panda Paper Art' },
];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('gallery'); // 'gallery', 'shop', 'categories', or 'settings'
    const [images, setImages] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [settings, setSettings] = useState({ phone: '', email: '' });

    // Form states
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productForm, setProductForm] = useState({
        name: '', price: '', category: '', image: '', tag: ''
    });

    const [newCategory, setNewCategory] = useState('');
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState(null);

    const [orders, setOrders] = useState([]);
    const [orderFilter, setOrderFilter] = useState('All');

    useEffect(() => {
        if (localStorage.getItem('isAdminAuthenticated') !== 'true') {
            navigate('/login');
        }

        // Load Gallery
        const savedGallery = localStorage.getItem('youvi_gallery');
        if (savedGallery) {
            setImages(JSON.parse(savedGallery));
        } else {
            // Seed starter gallery
            setImages(starterGallery);
            localStorage.setItem('youvi_gallery', JSON.stringify(starterGallery));
        }

        // Load Shop
        const savedShop = localStorage.getItem('youvi_shop_products');
        if (savedShop) {
            setProducts(JSON.parse(savedShop));
        } else {
            setProducts(initialProducts);
            localStorage.setItem('youvi_shop_products', JSON.stringify(initialProducts));
        }

        // Load Categories
        const savedCats = localStorage.getItem('youvi_categories');
        if (savedCats) setCategories(JSON.parse(savedCats));
        else {
            const initialCats = ['Necklaces', 'Charms', 'Resin Art', 'Lockets', 'Jewelry'];
            setCategories(initialCats);
            localStorage.setItem('youvi_categories', JSON.stringify(initialCats));
        }

        // Load Settings
        const savedSettings = localStorage.getItem('youvi_settings');
        if (savedSettings) setSettings(JSON.parse(savedSettings));
        else {
            const initialSettings = { phone: '+91 98765 43210', email: 'hello@youvipresents.com' };
            setSettings(initialSettings);
            localStorage.setItem('youvi_settings', JSON.stringify(initialSettings));
        }

        // Load Orders
        const savedOrders = localStorage.getItem('youvi_orders');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        } else {
            // Seed some dummy orders for demo
            const dummyOrders = [
                {
                    id: 'ORD-DEMO1',
                    date: new Date().toISOString(),
                    customer: { firstName: 'Alice', lastName: 'Wonder', email: 'alice@example.com', address: '123 Fantasy Lane', city: 'Fairyland' },
                    items: [{ name: 'Black Star Necklace', price: '₹ 299', quantity: 1 }],
                    total: 299,
                    status: 'Received'
                },
                {
                    id: 'ORD-DEMO2',
                    date: new Date(Date.now() - 86400000).toISOString(),
                    customer: { firstName: 'Bob', lastName: 'Builder', email: 'bob@example.com', address: '456 Construction Rd', city: 'Builderville' },
                    items: [{ name: 'Silver Bow Charm', price: '₹ 150', quantity: 2 }],
                    total: 300,
                    status: 'Delivered'
                }
            ];
            setOrders(dummyOrders);
            localStorage.setItem('youvi_orders', JSON.stringify(dummyOrders));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAdminAuthenticated');
        navigate('/login');
    };

    // Category Logic
    const handleAddCategory = (e) => {
        e.preventDefault();
        if (!newCategory.trim()) return;
        if (categories.includes(newCategory)) {
            showStatus('Category already exists!', 'error');
            return;
        }
        const updated = [...categories, newCategory.trim()];
        setCategories(updated);
        localStorage.setItem('youvi_categories', JSON.stringify(updated));
        setNewCategory('');
        showStatus('Category added!');
    };

    const deleteCategory = (cat) => {
        const updated = categories.filter(c => c !== cat);
        setCategories(updated);
        localStorage.setItem('youvi_categories', JSON.stringify(updated));
        showStatus('Category removed');
    };

    // Gallery Logic
    const handleGalleryUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        const reader = new FileReader();
        reader.onloadend = () => {
            try {
                const newItem = { id: Date.now().toString(), name: file.name, url: reader.result };
                const updated = [newItem, ...images];
                // Check size roughly
                const size = new Blob([JSON.stringify(updated)]).size;
                if (size > 5000000) { // 5MB limit check (approx)
                    showStatus('Gallery too full! Delete items first.', 'error');
                    setUploading(false);
                    return;
                }

                localStorage.setItem('youvi_gallery', JSON.stringify(updated));
                setImages(updated);
                showStatus('Image added to gallery!');
            } catch (error) {
                console.error("Gallery Upload Error:", error);
                if (error.name === 'QuotaExceededError' || error.code === 22) {
                    showStatus('Image too large! Storage full.', 'error');
                } else {
                    showStatus('Failed to upload image.', 'error');
                }
            } finally {
                setUploading(false);
            }
        };
        reader.readAsDataURL(file);
    };

    const deleteGalleryItem = (id) => {
        try {
            const updated = images.filter(img => String(img.id) !== String(id));
            setImages(updated);
            localStorage.setItem('youvi_gallery', JSON.stringify(updated));
        } catch (error) {
            console.error("Gallery Delete Error", error);
        }
    };

    // Shop Logic
    const handleProductSubmit = (e) => {
        e.preventDefault();

        try {
            let updatedProducts;
            if (editingProduct) {
                // Ensure IDs match even if one is string and other is number
                updatedProducts = products.map(p => String(p.id) === String(editingProduct.id) ? { ...productForm, id: p.id } : p);
                showStatus('Product updated!');
            } else {
                const newProduct = { ...productForm, id: Date.now().toString() };
                updatedProducts = [newProduct, ...products];
                showStatus('Product added to shop!');
            }

            // Try modifying state and local storage
            localStorage.setItem('youvi_shop_products', JSON.stringify(updatedProducts));
            setProducts(updatedProducts);
            closeProductModal();
        } catch (error) {
            console.error("Storage Error:", error);
            if (error.name === 'QuotaExceededError' || error.code === 22) {
                showStatus('Image too large! Local storage is full.', 'error');
            } else {
                showStatus('Failed to save product.', 'error');
            }
        }
    };

    const deleteProduct = (id) => {
        try {
            const updated = products.filter(p => String(p.id) !== String(id));
            localStorage.setItem('youvi_shop_products', JSON.stringify(updated));
            setProducts(updated);
            showStatus('Product removed');
        } catch (error) {
            console.error("Delete Error:", error);
            showStatus('Failed to remove product.', 'error');
        }
    };

    const openProductModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setProductForm(product);
        } else {
            setEditingProduct(null);
            setProductForm({ name: '', price: '', category: categories[0] || '', image: '', tag: '' });
        }
        setIsProductModalOpen(true);
    };

    const closeProductModal = () => {
        setIsProductModalOpen(false);
        setEditingProduct(null);
    };

    const handleProductImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setProductForm({ ...productForm, image: reader.result });
        };
        reader.readAsDataURL(file);
    };

    const handleSettingsSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('youvi_settings', JSON.stringify(settings));
        showStatus('Settings updated successfully!');
    };

    const showStatus = (msg, type = 'success') => {
        setStatus({ type, message: msg });
        setTimeout(() => setStatus(null), 3000);
    };

    // Orders Logic
    const updateOrderStatus = (orderId, newStatus) => {
        const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
        setOrders(updated);
        localStorage.setItem('youvi_orders', JSON.stringify(updated));
        showStatus(`Order marked as ${newStatus}`);
    };

    const deleteOrder = (orderId) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            const updated = orders.filter(o => o.id !== orderId);
            setOrders(updated);
            localStorage.setItem('youvi_orders', JSON.stringify(updated));
            showStatus('Order deleted');
        }
    };

    const filteredOrders = orderFilter === 'All' ? orders : orders.filter(o => o.status === orderFilter);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-accent-deep-brown text-white hidden md:flex flex-col p-6 fixed h-full z-10">
                <div className="mb-10">
                    <h1 className="text-xl font-playfair font-bold text-primary-soft-rose">You.vi Admin</h1>
                </div>

                <nav className="flex-grow space-y-4">
                    <button
                        onClick={() => setActiveTab('gallery')}
                        className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all ${activeTab === 'gallery' ? 'bg-white text-accent-deep-brown shadow-lg font-bold' : 'hover:bg-white/10'}`}
                    >
                        <ImageIcon size={20} />
                        <span>Gallery</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('shop')}
                        className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all ${activeTab === 'shop' ? 'bg-white text-accent-deep-brown shadow-lg font-bold' : 'hover:bg-white/10'}`}
                    >
                        <ShoppingBag size={20} />
                        <span>Shop Products</span>
                    </button>
                    <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all ${activeTab === 'orders' ? 'bg-white text-accent-deep-brown shadow-lg font-bold' : 'hover:bg-white/10'}`}>
                        <CheckCircle size={20} /> <span>Orders</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('categories')}
                        className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all ${activeTab === 'categories' ? 'bg-white text-accent-deep-brown shadow-lg font-bold' : 'hover:bg-white/10'}`}
                    >
                        <Filter size={20} />
                        <span>Categories</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`flex items-center gap-3 w-full p-4 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-white text-accent-deep-brown shadow-lg font-bold' : 'hover:bg-white/10'}`}
                    >
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                </nav>

                <button onClick={handleLogout} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors p-3 mt-auto">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-grow md:ml-64 p-4 md:p-10 overflow-y-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div>
                            <h2 className="text-3xl font-playfair font-bold text-accent-deep-brown capitalize">{activeTab} Manager</h2>
                            <p className="text-gray-500">Manage your store's {activeTab}</p>
                        </div>
                        <a
                            href="/"
                            className="text-sm text-primary-soft-rose font-bold hover:underline flex items-center gap-1"
                        >
                            View Website &rarr;
                        </a>
                    </div>

                    {activeTab === 'gallery' ? (
                        <div className="relative">
                            <input type="file" id="gal-upload" className="hidden" onChange={handleGalleryUpload} accept="image/*" />
                            <label htmlFor="gal-upload" className="flex items-center gap-2 px-8 py-4 bg-primary-soft-rose text-accent-deep-brown rounded-full font-bold cursor-pointer hover:shadow-xl transition-all">
                                <Plus size={20} />
                                <span>Add to Gallery</span>
                            </label>
                        </div>
                    ) : activeTab === 'shop' ? (
                        <button onClick={() => openProductModal()} className="flex items-center gap-2 px-8 py-4 bg-accent-deep-brown text-white rounded-full font-bold hover:shadow-xl transition-all">
                            <Plus size={20} />
                            <span>Add New Product</span>
                        </button>
                    ) : activeTab === 'orders' ? (
                        <div className="flex gap-2">
                            {['All', 'Received', 'Pending', 'Delivered'].map(status => (
                                <button
                                    key={status}
                                    onClick={() => setOrderFilter(status)}
                                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${orderFilter === status ? 'bg-accent-deep-brown text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 text-primary-soft-rose font-bold">
                            <Settings size={20} />
                            <span className="capitalize">{activeTab} Configuration</span>
                        </div>
                    )}
                </header>

                {status && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center gap-2">
                        <CheckCircle size={18} /> {status.message}
                    </motion.div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {activeTab === 'gallery' && (
                        images.map(img => (
                            <div key={img.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group border border-gray-100">
                                <div className="h-48 relative overflow-hidden">
                                    <img src={img.url} className="w-full h-full object-cover" alt="" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button onClick={() => deleteGalleryItem(img.id)} className="p-3 bg-red-500 text-white rounded-full"><Trash2 size={20} /></button>
                                    </div>
                                </div>
                                <div className="p-4 text-sm text-gray-400 italic truncate">{img.name}</div>
                            </div>
                        ))
                    )}

                    {activeTab === 'shop' && (
                        products.map(p => (
                            <div key={p.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group border border-gray-100">
                                <div className="h-48 relative overflow-hidden">
                                    <img src={p.image} className="w-full h-full object-cover" alt="" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                        <button onClick={() => openProductModal(p)} className="p-3 bg-blue-500 text-white rounded-full"><Edit3 size={18} /></button>
                                        <button onClick={() => deleteProduct(p.id)} className="p-3 bg-red-500 text-white rounded-full"><Trash2 size={18} /></button>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="text-xs text-primary-soft-rose font-bold uppercase tracking-widest mb-1">{p.category}</div>
                                    <h4 className="font-bold text-accent-deep-brown">{p.name}</h4>
                                    <div className="text-sm font-medium text-gray-500">{p.price}</div>
                                </div>
                            </div>
                        ))
                    )}

                    {activeTab === 'categories' && (
                        <div className="col-span-full max-w-2xl mx-auto w-full space-y-8">
                            <form onSubmit={handleAddCategory} className="flex gap-4">
                                <input
                                    value={newCategory}
                                    onChange={e => setNewCategory(e.target.value)}
                                    placeholder="Enter new category name..."
                                    className="flex-grow bg-white rounded-2xl p-4 shadow-sm outline-none focus:ring-2 focus:ring-primary-soft-rose transition-all"
                                />
                                <button type="submit" className="px-8 bg-accent-deep-brown text-white rounded-2xl font-bold hover:bg-primary-soft-rose transition-all">
                                    ADD CATEGORY
                                </button>
                            </form>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {categories.map(cat => (
                                    <div key={cat} className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm group border">
                                        <span className="font-bold text-accent-deep-brown">{cat}</span>
                                        <button
                                            onClick={() => deleteCategory(cat)}
                                            className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="col-span-full max-w-2xl mx-auto w-full pb-20">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-[40px] shadow-xl p-8 md:p-12 border border-gray-100"
                            >
                                <h3 className="text-2xl font-playfair font-bold text-accent-deep-brown mb-8 flex items-center gap-3">
                                    <Settings className="text-primary-soft-rose" size={24} />
                                    Update Contact Information
                                </h3>
                                <form onSubmit={handleSettingsSubmit} className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                            <Phone size={16} className="text-primary-soft-rose" />
                                            Business Phone Number
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            value={settings.phone}
                                            onChange={e => setSettings({ ...settings, phone: e.target.value })}
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose transition-all font-medium text-accent-deep-brown"
                                            placeholder="+91 00000 00000"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                            <Mail size={16} className="text-primary-soft-rose" />
                                            Business Email Address
                                        </label>
                                        <input
                                            required
                                            type="email"
                                            value={settings.email}
                                            onChange={e => setSettings({ ...settings, email: e.target.value })}
                                            className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary-soft-rose transition-all font-medium text-accent-deep-brown"
                                            placeholder="contact@youvi.com"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-accent-deep-brown text-white rounded-2xl font-bold tracking-widest uppercase hover:bg-primary-soft-rose hover:text-accent-deep-brown transition-all shadow-xl"
                                    >
                                        SAVE CONTACT SETTINGS
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div className="col-span-full space-y-4">
                            {filteredOrders.length === 0 ? (
                                <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
                                    <p className="text-gray-400">No {orderFilter !== 'All' ? orderFilter.toLowerCase() : ''} orders found.</p>
                                </div>
                            ) : (
                                filteredOrders.map(order => (
                                    <div key={order.id} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
                                        <div className="flex-1 space-y-2">
                                            <div className="flex items-center gap-3">
                                                <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">{order.id}</span>
                                                <span className="text-gray-400 text-xs">{new Date(order.date).toLocaleDateString()}</span>
                                            </div>
                                            <h4 className="font-bold text-accent-deep-brown text-lg">{order.customer.firstName} {order.customer.lastName}</h4>
                                            <p className="text-sm text-gray-500">{order.customer.address}, {order.customer.city}</p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {order.items.map((item, idx) => (
                                                    <span key={idx} className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded-lg border border-pink-100">
                                                        {item.quantity}x {item.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex flex-col md:flex-row items-center gap-6 w-full lg:w-auto">
                                            <div className="text-right">
                                                <div className="text-xs text-gray-400 uppercase tracking-widest">Total</div>
                                                <div className="text-xl font-bold text-accent-deep-brown">₹ {order.total}</div>
                                            </div>

                                            <div className="flex items-center bg-gray-50 rounded-2xl p-1.5 self-stretch justify-center">
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'Received')}
                                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${order.status === 'Received' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                                                >
                                                    Received
                                                </button>
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'Pending')}
                                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${order.status === 'Pending' ? 'bg-white shadow-sm text-yellow-600' : 'text-gray-400 hover:text-gray-600'}`}
                                                >
                                                    Pending
                                                </button>
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'Delivered')}
                                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${order.status === 'Delivered' ? 'bg-white shadow-sm text-green-600' : 'text-gray-400 hover:text-gray-600'}`}
                                                >
                                                    Delivered
                                                </button>
                                            </div>

                                            <button onClick={() => deleteOrder(order.id)} className="p-3 text-red-200 hover:text-red-500 transition-colors">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {((activeTab === 'gallery' && images.length === 0) || (activeTab === 'shop' && products.length === 0)) && (
                    <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-gray-100 mt-6">
                        <p className="text-gray-400">Nothing here yet. Click the button above to add items!</p>
                    </div>
                )}
            </main>

            {/* Product Modal */}
            <AnimatePresence>
                {isProductModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeProductModal} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden">
                            <div className="p-8 border-b flex justify-between items-center">
                                <h3 className="text-2xl font-playfair font-bold text-accent-deep-brown">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                                <button onClick={closeProductModal} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
                            </div>
                            <form onSubmit={handleProductSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Name</label>
                                        <input required value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary-soft-rose" placeholder="E.g. Star Necklace" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Price</label>
                                        <input required value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary-soft-rose" placeholder="E.g. ₹ 599" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Category</label>
                                        <select value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary-soft-rose">
                                            {categories.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Tag (Optional)</label>
                                        <input value={productForm.tag} onChange={e => setProductForm({ ...productForm, tag: e.target.value })} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary-soft-rose" placeholder="E.g. Best Seller" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Product Image</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="w-20 h-20 rounded-2xl bg-gray-100 overflow-hidden flex-shrink-0 border">
                                            {productForm.image ? <img src={productForm.image} className="w-full h-full object-cover" /> : <ImageIcon className="w-full h-full p-6 text-gray-300" />}
                                        </div>
                                        <input type="file" onChange={handleProductImageUpload} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-soft-rose file:text-accent-deep-brown hover:file:bg-pink-100" />
                                    </div>
                                </div>
                                <button className="w-full bg-accent-deep-brown text-white py-4 rounded-2xl font-bold tracking-widest shadow-xl hover:bg-primary-soft-rose transition-all">
                                    {editingProduct ? 'SAVE CHANGES' : 'PUBLISH PRODUCT'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDashboard;
