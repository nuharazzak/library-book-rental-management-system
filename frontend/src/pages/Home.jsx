import { Link } from 'react-router-dom';

const Home = () => {

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-emerald-50 py-24">

                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h1 className="text-5xl font-bold text-emerald-800 mb-6">
                        Discover Your Next Favorite Book
                    </h1>

                    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                        Explore our collection of books and enjoy
                        an easy and convenient book rental experience.
                        Your next great read is just a click away!
                    </p>

                    <Link
                        to="/books"
                        className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
                    >
                        Explore Books
                    </Link>

                </div>

            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">

                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                    Why Choose BookNest?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div className="bg-white p-8 rounded-xl shadow-sm text-center">

                        <div className="text-4xl mb-4">📚</div>

                        <h3 className="text-xl font-bold mb-3">
                            Wide Collection
                        </h3>

                        <p className="text-gray-600">
                            Explore books from different categories
                            and discover something new.
                        </p>

                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm text-center">

                        <div className="text-4xl mb-4">🛒</div>

                        <h3 className="text-xl font-bold mb-3">
                            Easy Rental
                        </h3>

                        <p className="text-gray-600">
                            Add your favorite books to your cart
                            and complete your rental easily.
                        </p>

                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm text-center">

                        <div className="text-4xl mb-4">📧</div>

                        <h3 className="text-xl font-bold mb-3">
                            Email Confirmation
                        </h3>

                        <p className="text-gray-600">
                            Receive email confirmations
                            when you successfully place an order.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Home;