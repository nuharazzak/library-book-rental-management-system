import { useEffect, useState } from 'react';
import api from '../services/api';
import BookCard from '../components/BookCard';

const Books = () => {

    const [books, setBooks] = useState([]);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [format, setFormat] = useState('');

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({});

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch books
    const fetchBooks = async () => {

        try {

            setLoading(true);
            setError('');

            const response = await api.get('/books', {
                params: {
                    search,
                    category,
                    format,
                    page,
                    limit: 8,
                },
            });

            setBooks(response.data.books);
            setPagination(response.data.pagination);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Failed to load books.'
            );

        } finally {

            setLoading(false);

        }
    };

    // Fetch books when filters change
    useEffect(() => {

        fetchBooks();

    }, [search, category, format, page]);

    return (

        <div className="min-h-screen bg-gray-50 py-10">

            <div className="max-w-7xl mx-auto px-6">

                {/* Page Heading */}
                <div className="text-center mb-10">

                    <h1 className="text-4xl font-bold text-emerald-800">
                        Explore Our Books
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Discover books and find your next favorite read.
                    </p>

                </div>

                {/* Search and Filters */}
                <div className="bg-white p-5 rounded-xl shadow-sm mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />

                    {/* Category Filter */}
                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setPage(1);
                        }}
                        className="border border-gray-300 rounded-lg p-3"
                    >

                        <option value="">All Categories</option>
                        <option value="Fiction">Fiction</option>
                        <option value="Non-Fiction">Non-Fiction</option>
                        <option value="Academic">Academic</option>
                        <option value="Comics">Comics</option>

                    </select>

                    {/* Format Filter */}
                    <select
                        value={format}
                        onChange={(e) => {
                            setFormat(e.target.value);
                            setPage(1);
                        }}
                        className="border border-gray-300 rounded-lg p-3"
                    >

                        <option value="">All Formats</option>
                        <option value="Hardcover">Hardcover</option>
                        <option value="Paperback">Paperback</option>
                        <option value="E-Book">E-Book</option>

                    </select>

                </div>

                {/* Loading */}
                {loading && (
                    <p className="text-center text-emerald-700 py-10">
                        Loading books...
                    </p>
                )}

                {/* Error */}
                {error && (
                    <p className="text-center text-red-600 py-5">
                        {error}
                    </p>
                )}

                {/* Book List */}
                {!loading && !error && (

                    <>
                        {books.length > 0 ? (

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                                {books.map((book) => (

                                    <BookCard
                                        key={book._id}
                                        book={book}
                                    />

                                ))}

                            </div>

                        ) : (

                            <p className="text-center text-gray-500 py-10">
                                No books found.
                            </p>

                        )}

                    </>

                )}

                {/* Pagination */}
                {!loading && pagination.totalPages > 1 && (

                    <div className="flex justify-center items-center gap-4 mt-10">

                        <button
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                            className="px-5 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-300"
                        >
                            Previous
                        </button>

                        <span className="font-medium text-gray-700">
                            Page {pagination.currentPage} of {pagination.totalPages}
                        </span>

                        <button
                            disabled={page === pagination.totalPages}
                            onClick={() => setPage(page + 1)}
                            className="px-5 py-2 bg-emerald-600 text-white rounded-lg disabled:bg-gray-300"
                        >
                            Next
                        </button>

                    </div>

                )}

            </div>

        </div>

    );
};

export default Books;