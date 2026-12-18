import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";

const Checkout = () => {

    const { cart, loading, fetchCart } = useCart();

    const [placingOrder, setPlacingOrder] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const items = cart?.items || [];

    const totalAmount = items.reduce((total, item) => {
        return total + item.book.rentalFee * item.quantity;
    }, 0);

  
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);

    const handleCheckout = async () => {
        try {
            setPlacingOrder(true);

            const { data } = await api.post("/orders/checkout");

            alert(data.message);

            await fetchCart();

            navigate("/my-orders");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Checkout failed. Please try again."
            );
        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Loading checkout...</p>;
    }

    if (items.length === 0) {
        return (
            <div className="text-center mt-16">

                <h2 className="text-2xl font-bold mb-4">
                    Your Cart is Empty
                </h2>

                <Link
                    to="/books"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                    Browse Books
                </Link>

            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">

            <h1 className="text-3xl font-bold mb-8">
                Checkout
            </h1>

          
            <div className="bg-white shadow rounded-lg p-6">

                <h2 className="text-xl font-semibold mb-6">
                    Order Summary
                </h2>

                {items.map((item) => (

                    <div
                        key={item.book._id}
                        className="flex justify-between border-b py-4"
                    >

                        <div>
                            <h3 className="font-semibold">
                                {item.book.title}
                            </h3>

                            <p className="text-gray-500">
                                Author: {item.book.author}
                            </p>

                            <p className="text-gray-500">
                                Quantity: {item.quantity}
                            </p>
                        </div>

                        <p className="font-semibold">
                            Rs. {(item.book.rentalFee * item.quantity).toFixed(2)}
                        </p>

                    </div>

                ))}

                
                <div className="flex justify-between mt-6 text-lg font-bold">

                    <span>Total Rental Fee</span>

                    <span>Rs. {totalAmount.toFixed(2)}</span>

                </div>

                
                <div className="mt-6 bg-blue-50 p-4 rounded-lg">

                    <p className="font-semibold">
                        Rental Due Date
                    </p>

                    <p className="text-gray-600">
                        {dueDate.toDateString()}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        Books must be returned within 7 days.
                    </p>

                </div>

                <button
                    onClick={handleCheckout}
                    disabled={placingOrder}
                    className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold disabled:bg-gray-400"
                >
                    {placingOrder ? "Processing..." : "Place Order"}
                </button>

            </div>

        </div>
    );
};

export default Checkout;