import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Generate a unique key for each cart item (product + size + color)
    const itemKey = (productId, size, color) => `${productId}-${size}-${color}`;

    const addToCart = useCallback((product, size, color, quantity = 1) => {
        const key = itemKey(product.id, size, color);
        setCartItems(prev => {
            const existing = prev.find(item => item.key === key);
            if (existing) {
                return prev.map(item =>
                    item.key === key
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, {
                key,
                product,
                size,
                color,
                quantity,
            }];
        });
        setIsCartOpen(true);
    }, []);

    const removeFromCart = useCallback((key) => {
        setCartItems(prev => prev.filter(item => item.key !== key));
    }, []);

    const updateQuantity = useCallback((key, qty) => {
        if (qty <= 0) {
            removeFromCart(key);
            return;
        }
        setCartItems(prev =>
            prev.map(item => item.key === key ? { ...item, quantity: qty } : item)
        );
    }, [removeFromCart]);

    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    const getTotal = useCallback(() => {
        return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }, [cartItems]);

    const getItemCount = useCallback(() => {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    }, [cartItems]);

    return (
        <CartContext.Provider value={{
            cartItems,
            isCartOpen,
            setIsCartOpen,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getTotal,
            getItemCount,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}
