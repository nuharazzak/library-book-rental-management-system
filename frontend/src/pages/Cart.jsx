import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {

    const {
        cart,
        loading,
        fetchCart,
        updateCartItem,
        removeCartItem
    } = useCart();

    useEffect(() => {
        fetchCart();
    }, []);

    // Increase quantity
    const increaseQuantity = async (item) => {
        try {
            await updateCartItem(
                item.book._id,
                item.quantity + 1
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update quantity"
            );
        }
    };

    // Decrease quantity
    const decreaseQuantity = async (item) => {

        if (item.quantity <= 1) {
            return;
        }

        try {
            await updateCartItem(
                item.book._id,
                item.quantity - 1
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update quantity"
            );
        }
    };

    // Remove item
    const handleRemove = async (bookId) => {

        try {
            await removeCartItem(bookId);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to remove book"
            );
        }
    };

    if (loading) {
        return (
            <div className="text-center mt-10">
                Loading cart...
            </div>
        );
    }

    const items = cart?.items || [];

    if (items.length === 0) {
        return (
            <div className="text-center mt-16">

                <h2 className="text-2xl font-bold mb-4">
                    Your Cart is Empty
                </h2>

                <p className="text-gray-500 mb-6">
                    You haven't added any books yet.
                </p>

                <Link
                    to="/books"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                    Browse Books
                </Link>

            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-8">
                My Shopping Cart
            </h1>

            <div className="space-y-4">

                {items.map((item) => (

                    <div
                        key={item.book._id}
                        className="flex items-center justify-between bg-white shadow rounded-lg p-5"
                    >

                        {/* Book Details */}
                        <div>
                            <h2 className="text-lg font-semibold">
                                {item.book.title}
                            </h2>

                            <p className="text-gray-500">
                                Author: {item.book.author}
                            </p>

                            <p className="text-gray-500">
                                Category: {item.book.category}
                            </p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => decreaseQuantity(item)}
                                disabled={item.quantity <= 1}
                                className="bg-gray-200 px-3 py-1 rounded disabled:opacity-40"
                            >
                                -
                            </button>

                            <span className="font-semibold">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => increaseQuantity(item)}
                                className="bg-gray-200 px-3 py-1 rounded"
                            >
                                +
                            </button>

                        </div>

                        {/* Remove Button */}
                        <button
                            onClick={() => handleRemove(item.book._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                        >
                            Remove
                        </button>

                    </div>

                ))}

                {/* Checkout */}
                <Link
                    to="/checkout"
                    className="block text-center bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg mt-8"
                >
                    Proceed to Checkout
                </Link>

            </div>

        </div>
    );
};

export default Cart;