import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const BookDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchBook = async () => {

            try {

                const response = await api.get(`/books/${id}`);

                setBook(response.data.book);

            } catch (error) {

                setError(
                    error.response?.data?.message || "Failed to load book details"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchBook();

    }, [id]);

    if (loading) {
        return <p className="text-center mt-10">Loading book details...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500 mt-10">{error}</p>;
    }

    if (!book) {
        return <p className="text-center mt-10">Book not found.</p>;
    }

    return (

        <div className="max-w-5xl mx-auto p-6">

            <button
                onClick={() => navigate("/books")}
                className="mb-6 text-blue-600 hover:underline"
            >
                ← Back to Books
            </button>

            <div className="grid md:grid-cols-2 gap-8 bg-white shadow rounded-lg p-6">

                <div>
                    <img
                        src={
                            book.coverImage
                                ? `http://localhost:5000/api/books/${book._id}/cover`
                                : "https://placehold.co/400x500?text=No+Book+Cover"
                        }
                        alt={book.title}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/400x500?text=No+Book+Cover";
                        }}
                        className="w-full max-h-[450px] object-contain rounded"
                    />
                </div>

                <div>

                    <h1 className="text-3xl font-bold mb-4">
                        {book.title}
                    </h1>

                    <p className="text-gray-600 mb-3">
                        Author: {book.author}
                    </p>

                    <p className="mb-4">
                        {book.description}
                    </p>

                    <p className="mb-2">
                        <strong>Category:</strong> {book.category}
                    </p>

                    <p className="mb-2">
                        <strong>Formats:</strong> {book.format?.join(", ")}
                    </p>

                    <p className="mb-2">
                        <strong>Total Copies:</strong> {book.totalCopies}
                    </p>

                    <p className="mb-4">
                        <strong>Available Copies:</strong> {book.availableCopies}
                    </p>

                    <span className={`font-semibold ${
                        book.availableCopies > 0
                            ? "text-green-600"
                            : "text-red-600"
                    }`}>
                        {book.availableCopies > 0 ? "Available" : "Out of Stock"}
                    </span>

                </div>

            </div>

        </div>
    );
};

export default BookDetails;