import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';

export default function Cart() {
    const { cartItems, getTotal, getItemCount, clearCart } = useCart();
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const subtotal = getTotal();
    const shipping = subtotal >= 150 ? 0 : 12.99;
    const tax = subtotal * 0.085;
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const total = subtotal + shipping + tax - discount;

    const handlePromo = () => {
        if (promoCode.toUpperCase() === 'DRAPORA10') {
            setPromoApplied(true);
        } else {
            alert('Invalid promo code. Try DRAPORA10');
        }
    };

    const handleCheckout = () => {
        setOrderPlaced(true);
        clearCart();
    };

    if (orderPlaced) {
        return (
            <main className="max-w-7xl mx-auto px-6 py-20 text-center">
                <div className="max-w-md mx-auto">
                    <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <span className="material-symbols-outlined text-green-500 text-5xl filled">check_circle</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 mb-3">Order Confirmed! 🎉</h1>
                    <p className="text-slate-500 mb-2">Thank you for shopping with Rithu Clothing.</p>
                    <p className="text-slate-400 text-sm mb-8">
                        Your order has been placed successfully. A confirmation email will be sent to you shortly.
                    </p>
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 text-left">
                        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Order Details</p>
                        <div className="space-y-2 text-sm text-slate-600">
                            <div className="flex justify-between"><span>Order #</span><span className="font-bold">DRP-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span></div>
                            <div className="flex justify-between"><span>Estimated Delivery</span><span className="font-bold">3–5 Business Days</span></div>
                            <div className="flex justify-between"><span>Shipping</span><span className="font-bold text-green-600">Free</span></div>
                        </div>
                    </div>
                    <Link to="/collections" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary-dark transition-colors">
                        Continue Shopping
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                </div>
            </main>
        );
    }

    if (cartItems.length === 0) {
        return (
            <main className="max-w-7xl mx-auto px-6 py-20 text-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-primary text-5xl">shopping_bag</span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 mb-3">Your cart is empty</h1>
                <p className="text-slate-400 mb-8">Add some products to get started.</p>
                <Link to="/collections" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary-dark transition-colors">
                    Browse Collections
                    <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
            </main>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-1">Your Cart</h1>
                    <p className="text-slate-400">{getItemCount()} item{getItemCount() !== 1 ? 's' : ''} ready for checkout</p>
                </div>
                <button
                    onClick={clearCart}
                    className="text-sm text-red-400 hover:text-red-600 font-bold flex items-center gap-1.5 transition-colors"
                >
                    <span className="material-symbols-outlined text-base">delete_sweep</span>
                    Clear Cart
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-10">
                {/* Items */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        {cartItems.map(item => (
                            <CartItem key={item.key} item={item} />
                        ))}
                    </div>
                    <div className="mt-4">
                        <Link to="/collections" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                            <span className="material-symbols-outlined text-base">arrow_back</span>
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <h2 className="text-xl font-black text-slate-900 mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Subtotal ({getItemCount()} items)</span>
                                <span className="font-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Shipping</span>
                                <span className={`font-bold ${shipping === 0 ? 'text-green-600' : ''}`}>
                                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Tax (8.5%)</span>
                                <span className="font-bold">${tax.toFixed(2)}</span>
                            </div>
                            {promoApplied && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-green-600 font-medium">Promo (DRAPORA10)</span>
                                    <span className="font-bold text-green-600">−${discount.toFixed(2)}</span>
                                </div>
                            )}
                        </div>

                        {/* Promo Code */}
                        <div className="border-t border-slate-100 pt-4 mb-4">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Promo Code</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={promoCode}
                                    onChange={e => setPromoCode(e.target.value)}
                                    placeholder="Enter code"
                                    disabled={promoApplied}
                                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm outline-none transition-all disabled:bg-slate-50 disabled:text-slate-400"
                                />
                                <button
                                    onClick={handlePromo}
                                    disabled={promoApplied}
                                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-bold text-slate-700 transition-colors disabled:opacity-50"
                                >
                                    {promoApplied ? '✓' : 'Apply'}
                                </button>
                            </div>
                            <p className="text-xs text-slate-400 mt-1.5">Try: DRAPORA10 for 10% off</p>
                        </div>

                        {/* Total */}
                        <div className="border-t border-slate-100 pt-4 mb-6">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-slate-900">Total</span>
                                <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <button
                            onClick={handleCheckout}
                            className="w-full py-4 bg-primary text-white rounded-2xl font-black text-base hover:bg-primary-dark transition-colors shadow-xl shadow-primary/30 flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">lock</span>
                            Proceed to Checkout
                        </button>
                        <p className="text-center text-xs text-slate-400 mt-3">
                            Secure checkout · SSL encrypted
                        </p>
                    </div>

                    {/* Trust */}
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 space-y-2">
                        {[
                            { icon: 'local_shipping', text: 'Free shipping on orders over $150' },
                            { icon: 'replay', text: 'Easy 30-day returns' },
                            { icon: 'verified', text: '100% authentic products' },
                        ].map(({ icon, text }) => (
                            <div key={text} className="flex items-center gap-2 text-sm text-slate-600">
                                <span className="material-symbols-outlined text-primary text-base">{icon}</span>
                                {text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
