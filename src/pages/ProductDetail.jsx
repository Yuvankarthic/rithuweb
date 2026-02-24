import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import ProductGallery from '../components/product/ProductGallery';
import SizeSelector from '../components/product/SizeSelector';
import ColorSelector from '../components/product/ColorSelector';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === Number(id));

    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState(null);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const [error, setError] = useState('');

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                <h2 className="text-2xl font-black text-slate-700 mb-2">Product Not Found</h2>
                <p className="text-slate-400 mb-6">This product doesn't exist or may have been removed.</p>
                <Link to="/collections" className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark">
                    Back to Collections
                </Link>
            </div>
        );
    }

    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        if (!selectedSize) { setError('Please select a size.'); return; }
        if (!selectedColor) { setError('Please select a color.'); return; }
        setError('');
        addToCart(product, selectedSize, selectedColor.name, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const handleBuyNow = () => {
        if (!selectedSize) { setError('Please select a size.'); return; }
        if (!selectedColor) { setError('Please select a color.'); return; }
        setError('');
        addToCart(product, selectedSize, selectedColor.name, qty);
        navigate('/cart');
    };

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    return (
        <main>
            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-slate-400 overflow-x-auto whitespace-nowrap">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <span className="material-symbols-outlined text-base">chevron_right</span>
                <Link to="/collections" className="hover:text-primary transition-colors">Collections</Link>
                <span className="material-symbols-outlined text-base">chevron_right</span>
                <span className="text-slate-900 font-medium truncate max-w-xs">{product.name}</span>
            </div>

            {/* Product */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-14 mb-12 sm:mb-20">
                {/* Gallery */}
                <ProductGallery images={product.images} name={product.name} />

                {/* Info */}
                <div className="flex flex-col gap-6">
                    {/* Badge + Name */}
                    <div>
                        {product.badge && (
                            <span className={`inline-block px-3 py-1 text-xs font-black uppercase tracking-wider rounded-full mb-3 ${product.badgeColor === 'red' ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'
                                }`}>
                                {product.badge}
                            </span>
                        )}
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <span key={i} className={`material-symbols-outlined text-lg ${i <= Math.round(product.rating) ? 'text-amber-400 filled' : 'text-slate-300'}`}>
                                        star
                                    </span>
                                ))}
                            </div>
                            <span className="text-sm text-slate-500 font-medium">{product.rating} ({product.reviews} reviews)</span>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4">
                        <span className="text-3xl sm:text-4xl font-black text-primary">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <>
                                <span className="text-xl text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-black">{discount}% OFF</span>
                            </>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-slate-500 leading-relaxed text-sm">{product.description}</p>

                    {/* Size */}
                    <SizeSelector
                        sizes={product.sizes}
                        selected={selectedSize}
                        onSelect={setSelectedSize}
                    />

                    {/* Color */}
                    <ColorSelector
                        colors={product.colors}
                        selected={selectedColor}
                        onSelect={setSelectedColor}
                    />

                    {/* Qty */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Quantity</h3>
                        <div className="flex items-center border border-slate-200 rounded-xl w-fit">
                            <button
                                onClick={() => setQty(q => Math.max(1, q - 1))}
                                className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white rounded-l-xl transition-colors"
                            >
                                <span className="material-symbols-outlined">remove</span>
                            </button>
                            <span className="w-12 h-10 flex items-center justify-center font-black text-slate-900">{qty}</span>
                            <button
                                onClick={() => setQty(q => q + 1)}
                                className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white rounded-r-xl transition-colors"
                            >
                                <span className="material-symbols-outlined">add</span>
                            </button>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-red-500 text-sm font-medium flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-base">error</span> {error}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button
                            onClick={handleAddToCart}
                            className={`flex-1 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 touch-manipulation ${added
                                ? 'bg-green-500 text-white'
                                : 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30'
                                }`}
                        >
                            <span className="material-symbols-outlined">
                                {added ? 'check_circle' : 'shopping_cart'}
                            </span>
                            {added ? 'Added!' : 'Add to Cart'}
                        </button>
                        <button
                            onClick={handleBuyNow}
                            className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-colors touch-manipulation"
                        >
                            Buy Now
                        </button>
                    </div>

                    {/* Trust */}
                    <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                        {[
                            { icon: 'local_shipping', label: 'Free Shipping' },
                            { icon: 'replay', label: '30-Day Returns' },
                            { icon: 'verified', label: 'Authentic Product' },
                        ].map(({ icon, label }) => (
                            <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                <span className="material-symbols-outlined text-primary text-base">{icon}</span>
                                {label}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="bg-white py-16">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex justify-between items-end mb-10">
                            <div>
                                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">You May Also Like</p>
                                <h2 className="text-3xl font-black text-slate-900">Complete the Look</h2>
                            </div>
                            <Link to="/collections" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                                View All <span className="material-symbols-outlined text-base">arrow_forward</span>
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {related.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
