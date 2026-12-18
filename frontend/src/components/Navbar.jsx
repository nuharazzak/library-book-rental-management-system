import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

const Navbar = () => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { cartCount, fetchCart } = useCart();

    useEffect(() => {
        fetchCart();
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-emerald-700">
                    📚 BookNest
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-6">

                    <Link
                        to="/"
                        className="text-gray-700 hover:text-emerald-600"
                    >
                        Home
                    </Link>

                    <Link
                        to="/books"
                        className="text-gray-700 hover:text-emerald-600"
                    >
                        Books
                    </Link>

                    {user && (
                        <>
                            
                            <Link
                                to="/cart"
                                className="text-gray-700 hover:text-blue-600 font-medium"
                            >
                                🛒 Cart ({cartCount})
                            </Link>

                            <Link
                                to="/my-orders"
                                className="text-gray-700 hover:text-emerald-600"
                            >
                                My Orders
                            </Link>
                            
                        </>
                    )}

                </div>

                {/* Authentication */}
                <div className="flex items-center gap-4">

                    {user ? (

                        <>
                            <span className="text-gray-700 font-medium">
                                Hi, {user.name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
                            >
                                Logout
                            </button>
                        </>

                    ) : (

                        <>
                            <Link
                                to="/login"
                                className="text-emerald-700 font-medium hover:text-emerald-800"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
                            >
                                Register
                            </Link>
                        </>

                    )}

                </div>

            </div>

        </nav>
    );
};

export default Navbar;