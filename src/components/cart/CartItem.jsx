import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
    const { removeFromCart, updateQuantity } = useCart();

    return (
        <div className="flex gap-4 py-4 border-b border-slate-100 last:border-0">
            {/* Image */}
            <div className="w-20 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
                <p className="text-xs text-primary font-bold uppercase tracking-wider mb-0.5">{item.product.category}</p>
                <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1 truncate">{item.product.name}</h4>
                <p className="text-xs text-slate-400 mb-3">
                    {item.size} · {item.color}
                </p>

                {/* Qty + Remove */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                        <button
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">remove</span>
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-sm font-bold text-slate-900">
                            {item.quantity}
                        </span>
                        <button
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">add</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="font-black text-primary text-base">
                            ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                            onClick={() => removeFromCart(item.key)}
                            className="text-slate-300 hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                        >
                            <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
