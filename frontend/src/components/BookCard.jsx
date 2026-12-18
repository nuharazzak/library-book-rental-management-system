import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";
import { useState } from "react";

const BookCard = ({ book }) => {
    const { addToCart } = useCart();

    const [adding, setAdding] = useState(false);

    const handleAddToCart = async () => {
        try {
            setAdding(true);

            await addToCart(book._id, 1);

            alert("Book added to cart successfully!");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to add book to cart"
            );
        } finally {
            setAdding(false);
        }
    };

    const coverUrl = book.coverImage
        ? `http://localhost:5000/api/books/${book._id}/cover`
        : "https://placehold.co/400x500?text=No+Book+Cover";

    return (
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">

            {/* Book Cover */}
            <div className="h-56 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden">

                <img
                    src={coverUrl}
                    alt={book.title}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/400x500?text=No+Book+Cover";
                    }}
                    className="w-full h-full object-contain"
                />

            </div>

            {/* Book Information */}
            <h3 className="text-lg font-bold text-gray-800">
                {book.title}
            </h3>

            <p className="text-gray-600 mt-1">
                By {book.author}
            </p>

            <p className="text-sm text-gray-500 mt-2">
                {book.category}
            </p>

            {/* Book Formats */}
            <div className="flex flex-wrap gap-2 mt-3">

                {book.format?.map((format, index) => (
                    <span
                        key={index}
                        className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs"
                    >
                        {format}
                    </span>
                ))}

            </div>

            <p className="mt-3 text-sm">
                Available copies: {book.availableCopies}
            </p>

            {/* View Details */}
            <Link
                to={`/books/${book._id}`}
                className="block text-center bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg mt-4"
            >
                View Details
            </Link>

            {/* Add to Cart */}
            <button
                onClick={handleAddToCart}
                disabled={adding || book.availableCopies <= 0}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-2 disabled:bg-gray-400"
            >
                {book.availableCopies <= 0
                    ? "Out of Stock"
                    : adding
                        ? "Adding..."
                        : "Add to Cart"}
            </button>

        </div>
    );
};

export default BookCard;