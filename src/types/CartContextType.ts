import { Product } from "../types/Product";

export type CartContextType = {
    cartItems: Product[];
    addToCart:(product: Product) => void;
    removeFromCart:(id: number) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    getItemTotal: (id:number) => number;
    getCartTotal: () => number;
    clearCart: () => void;
}