import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const BADGE_STYLES = {
    primary: 'bg-primary text-white',
    red: 'bg-red-500 text-white',
    amber: 'bg-amber-500 text-white',
};

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [wishlisted, setWishlisted] = useState(false);
    const [added, setAdded] = useState(false);

    const handleQuickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const size = product.sizes[0];
        const color = product.colors[0];
        addToCart(product, size, color.name);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setWishlisted(v => !v);
    };

    return (
        <Link to={`/product/${product.id}`} className="group block">
            {/* Image Container */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 mb-4 custom-shadow group-hover:custom-shadow-hover transition-all duration-300">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badge */}
                {product.badge && (
                    <span className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full ${BADGE_STYLES[product.badgeColor] || BADGE_STYLES.primary}`}>
                        {product.badge}
                    </span>
                )}

                {/* Wishlist */}
                <button
                    onClick={handleWishlist}
                    className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-800 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 shadow-sm"
                    aria-label="Add to wishlist"
                >
                    <span className={`material-symbols-outlined text-lg ${wishlisted ? 'text-red-500 filled' : ''}`}>
                        favorite
                    </span>
                </button>

                {/* Quick Add */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 sm:translate-y-full transition-transform duration-300 md:group-hover:translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0">
                    <button
                        onClick={handleQuickAdd}
                        className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 touch-manipulation ${added
                            ? 'bg-green-500 text-white'
                            : 'bg-white/95 backdrop-blur text-primary hover:bg-primary hover:text-white shadow-lg'
                            }`}
                    >
                        <span className="material-symbols-outlined text-base">
                            {added ? 'check_circle' : 'add_shopping_cart'}
                        </span>
                        {added ? 'Added!' : 'Quick Add'}
                    </button>
                </div>
                {/* Mobile Quick Add (Visible on small screens always or easily touchable) */}
                <button
                    onClick={handleQuickAdd}
                    className="absolute bottom-3 right-3 sm:hidden w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    aria-label="Quick add to cart"
                >
                    <span className="material-symbols-outlined text-lg">
                        {added ? 'check_circle' : 'add_shopping_cart'}
                    </span>
                </button>
            </div>

            {/* Info */}
            <div className="px-1">
                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="font-bold text-slate-900 text-base leading-tight mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                    </div>
                    {/* Stars */}
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-amber-400 text-sm filled">star</span>
                        <span className="text-xs font-semibold text-slate-500">{product.rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
