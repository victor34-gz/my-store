import { createContext } from "react";
import type { CartItem, Product } from "../types";

export type CartLine = Product & { quantity: number };

export type CartContextValue = {
    items: CartItem[];
    lines: CartLine[];
    totalCount: number;
    totalPrice: number;
    addToCart: (id: number) => void;
    decrease: (id: number) => void;
    remove: (id: number) => void;
    clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);
