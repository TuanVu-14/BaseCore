// src/contexts/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // Load cart from localStorage
    useEffect(() => {
        const stored = localStorage.getItem('cart');
        if (stored) setCartItems(JSON.parse(stored));
    }, []);

    // Save to localStorage whenever cart changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, variantId = null, quantity = 1) => {
        setCartItems(prev => {
            const existingIndex = prev.findIndex(item => 
                item.productId === product.id && item.variantId === variantId
            );
            if (existingIndex >= 0) {
                const newItems = [...prev];
                newItems[existingIndex].quantity += quantity;
                return newItems;
            } else {
                return [...prev, {
                    productId: product.id,
                    productName: product.name,
                    price: product.price,
                    imageUrl: product.imageUrl,
                    variantId: variantId,
                    quantity: quantity
                }];
            }
        });
    };

    const updateQuantity = (productId, variantId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId, variantId);
            return;
        }
        setCartItems(prev =>
            prev.map(item =>
                item.productId === productId && item.variantId === variantId
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const removeFromCart = (productId, variantId) => {
        setCartItems(prev =>
            prev.filter(item => !(item.productId === productId && item.variantId === variantId))
        );
    };

    const clearCart = () => setCartItems([]);

    const getTotalPrice = () => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const getTotalItems = () => {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart,
            getTotalPrice,
            getTotalItems
        }}>
            {children}
        </CartContext.Provider>
    );
};