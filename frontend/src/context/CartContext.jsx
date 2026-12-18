import { createContext, useContext, useState } from "react";
import api from "../services/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);

    
    const fetchCart = async () => {
        try {
            setLoading(true);

            const { data } = await api.get("/cart");

            setCart(data.cart);

        } catch (error) {
            console.error("Fetch cart error:", error);
        } finally {
            setLoading(false);
        }
    };
    const updateCartItem = async (bookId, quantity) => {
    try {

        const { data } = await api.put(`/cart/${bookId}`, {
            quantity
        });

        setCart(data.cart);

        return data;

    } catch (error) {
        console.error("Update cart error:", error);
        throw error;
    }
};


const removeCartItem = async (bookId) => {
    try {

        const { data } = await api.delete(`/cart/${bookId}`);

        setCart(data.cart);

        return data;

    } catch (error) {
        console.error("Remove cart item error:", error);
        throw error;
    }
};

    
    const addToCart = async (bookId, quantity = 1) => {
        try {
            const { data } = await api.post("/cart", {
                bookId,
                quantity
            });

            setCart(data.cart);

            return data;

        } catch (error) {
            console.error("Add to cart error:", error);
            throw error;
        }
    };

    const cartCount = cart?.items?.reduce(
        (total, item) => total + item.quantity,
        0
    ) || 0;

    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                cartCount,
                fetchCart,
                addToCart,
                updateCartItem,
                removeCartItem
            }}
        >
            {children}
        </CartContext.Provider>
    );
};





export const useCart = () => {
    return useContext(CartContext);
};