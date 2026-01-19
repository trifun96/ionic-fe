import React, { createContext, useContext, useState } from "react";
import { CartContextType } from "../types/CartContextType";
import { Product } from "../types/Product";

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartItems, setCartItems] = useState<Product[]>([]);

    const addToCart = (product: Product) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                item.id === product.id
                ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (id: number) => {
        setCartItems(prev => prev.filter(product => product.id !== id));
    };

    const increaseQuantity = (id: number) => {
        setCartItems(prev => prev.map(product => product.id === id ?
        { ...product, quantity: product.quantity + 1 } : product
        ))
    }

    const decreaseQuantity = (id: number) => {
        setCartItems(prev =>
            prev
            .map(product =>
            product.id === id ? { ...product, quantity: product.quantity - 1 } : product
            ).filter(product => product.quantity > 0
            ))
    };

    const getItemTotal = (id: number) => {
    const item = cartItems.find(item => item.id === id);
    return item ? item.price * item.quantity : 0;
};

    const getCartTotal = () => {
    return cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

const clearCart = () => {
  setCartItems([]);
};

         return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, getItemTotal, getCartTotal, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
    throw new Error("CartContext must be used within CartProvider");
}
    return context;
};
