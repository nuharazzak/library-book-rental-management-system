import { Routes, Route } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import ProtectedRoute from './components/ProtectedRoute';
import { CartProvider } from "./context/CartContext";

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';
import Books from './pages/Books';
import Cart from "./pages/Cart";
import Checkout from './pages/Checkout';
import BookDetails from './pages/BookDetails';
import MyOrders from './pages/Myorders';



function App() {

    return (
         <CartProvider>

            <AuthProvider>
            <Navbar/>

            <Routes>

                
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/books"  element={<Books />} />
                

                
                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/cart"
                        element={<Cart/>}
                    />

                    <Route
                        path="/checkout"
                        element={<Checkout />}
                    />

                    <Route
                        path="/my-orders"
                        element={<MyOrders />}
                    />

                </Route>


               <Route
                    path="/books/:id"
                    element={<BookDetails />}
                />

            </Routes>

        </AuthProvider>
            
        </CartProvider>
        
    );
}

export default App;