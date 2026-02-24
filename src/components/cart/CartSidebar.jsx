import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';

export default function CartSidebar() {
    const { cartItems, isCartOpen, setIsCartOpen, getTotal, getItemCount, clearCart } = useCart();
    const total = getTotal();
    const count = getItemCount();

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') setIsCartOpen(false); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [setIsCartOpen]);

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = isCartOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl animate-[slideIn_0.3s_ease-out]"
                style={{ animation: 'slideIn 0.3s ease-out' }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">shopping_bag</span>
                        <h2 className="text-lg font-black text-slate-900">Your Cart</h2>
                        {count > 0 && (
                            <span className="bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                                {count}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        {cartItems.length > 0 && (
                            <button
                                onClick={clearCart}
                                className="text-xs text-slate-400 hover:text-red-500 font-semibold transition-colors"
                            >
                                Clear all
                            </button>
                        )}
                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
                            aria-label="Close cart"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-2">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-12">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-primary text-4xl">shopping_bag</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-700 mb-2">Your cart is empty</h3>
                            <p className="text-slate-400 text-sm mb-6">Discover our premium collections</p>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary-dark transition-colors"
                            >
                                Shop Collections
                            </button>
                        </div>
                    ) : (
                        <div>
                            {cartItems.map(item => (
                                <CartItem key={item.key} item={item} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="border-t border-slate-100 px-4 sm:px-6 py-4 sm:py-5 space-y-3 bg-white pb-safe">
                        {/* Trust */}
                        <div className="flex items-center justify-center gap-4 py-2">
                            {[
                                { icon: 'local_shipping', label: 'Free shipping' },
                                { icon: 'lock', label: 'Secure checkout' },
                                { icon: 'replay', label: '30-day returns' },
                            ].map(({ icon, label }) => (
                                <div key={label} className="flex items-center gap-1 text-slate-400">
                                    <span className="material-symbols-outlined text-primary text-sm">{icon}</span>
                                    <span className="text-[10px] font-semibold">{label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Total */}
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-500 font-medium">Subtotal ({count} items)</span>
                            <span className="text-xl font-black text-slate-900">${total.toFixed(2)}</span>
                        </div>

                        {/* Go to Cart */}
                        <Link
                            to="/cart"
                            onClick={() => setIsCartOpen(false)}
                            className="w-full py-4 bg-primary text-white rounded-xl font-bold text-center block hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30 text-sm"
                        >
                            View Cart & Checkout →
                        </Link>

                        <button
                            onClick={() => setIsCartOpen(false)}
                            className="w-full py-3 text-slate-500 font-semibold text-sm hover:text-primary transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </>
    );
}
