import { useCallback, useMemo, type ReactNode } from "react";
import { CartContext, type CartLine } from "./CartContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import products from "../data/products.json";
import type { CartItem } from "../types";

function CartProvider({ children }: { children: ReactNode }) {

    const [items, setItems] = useLocalStorage<CartItem[]>("cart", []);

    const addToCart = useCallback((id: number) => {
        setItems((prev) =>
            prev.some((item) => item.id === id)
                ? prev.map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
                : [...prev, { id, quantity: 1 }]
        );
    }, [setItems]);

    const decrease = useCallback((id: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
                .filter((item) => item.quantity > 0)
        );
    }, [setItems]);

    const remove = useCallback((id: number) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }, [setItems]);

    const clear = useCallback(() => setItems([]), [setItems]);

    // اطلاعات کامل هر محصولِ داخل سبد
    const lines = useMemo<CartLine[]>(
        () =>
            items.flatMap((item) => {
                const product = products.find((p) => p.id === item.id);
                return product ? [{ ...product, quantity: item.quantity }] : [];
            }),
        [items]
    );

    const totalCount = lines.reduce((sum, l) => sum + l.quantity, 0);
    const totalPrice = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

    return (
        <CartContext.Provider
            value={{ items, lines, totalCount, totalPrice, addToCart, decrease, remove, clear }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
