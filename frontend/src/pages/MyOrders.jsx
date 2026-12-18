import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const MyOrders = () => {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch user orders
    const fetchOrders = async () => {
        try {
            setLoading(true);

            const { data } = await api.get("/orders/my-orders");

            setOrders(data.orders);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Loading
    if (loading) {
        return (
            <div className="text-center mt-10">
                Loading your orders...
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="text-center mt-10 text-red-600">
                {error}
            </div>
        );
    }

    // Empty orders
    if (orders.length === 0) {
        return (
            <div className="text-center mt-16">

                <h2 className="text-2xl font-bold mb-4">
                    No Orders Found
                </h2>

                <p className="text-gray-500 mb-6">
                    You haven't rented any books yet.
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
                My Orders
            </h1>

            <div className="space-y-6">

                {orders.map((order) => (

                    <div
                        key={order._id}
                        className="bg-white shadow rounded-lg p-6"
                    >

                        {/* Order Header */}
                        <div className="flex flex-wrap justify-between border-b pb-4 mb-4">

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Order #{order._id.slice(-8)}
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Ordered on: {new Date(order.createdAt).toDateString()}
                                </p>
                            </div>

                            <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium h-fit">
                                {order.status}
                            </span>

                        </div>

                        {/* Rented Books */}
                        <h3 className="font-semibold mb-4">
                            Rented Books
                        </h3>

                        <div className="space-y-4">

                            {order.items.map((item, index) => (

                                <div
                                    key={item.book?._id || index}
                                    className="flex justify-between items-center border-b pb-3"
                                >

                                    <div>
                                        <h4 className="font-medium">
                                            {item.book?.title || "Book unavailable"}
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Rental Fee: Rs. {item.rentalFee}
                                        </p>
                                    </div>

                                    <p className="font-semibold">
                                        Rs. {(item.rentalFee * item.quantity).toFixed(2)}
                                    </p>

                                </div>

                            ))}

                        </div>

                        {/* Order Summary */}
                        <div className="mt-5 space-y-3">

                            <div className="flex justify-between">
                                <span className="text-gray-600">
                                    Total Amount
                                </span>

                                <span className="font-bold">
                                    Rs. {order.totalAmount?.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-600">
                                    Due Date
                                </span>

                                <span className="font-medium">
                                    {new Date(order.dueDate).toDateString()}
                                </span>
                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default MyOrders;