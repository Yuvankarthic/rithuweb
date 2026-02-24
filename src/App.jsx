import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/cart/CartSidebar';

import Home from './pages/Home';
import Collections from './pages/Collections';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Contact from './pages/Contact';

function ScrollToTop() {
    // Scroll to top on route change
    const { pathname } = window.location;
    return null;
}

export default function App() {
    return (
        <CartProvider>
            <Router>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <div className="flex-1">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/collections" element={<Collections />} />
                            <Route path="/product/:id" element={<ProductDetail />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/contact" element={<Contact />} />
                            {/* Fallback */}
                            <Route path="*" element={
                                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
                                    <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">error</span>
                                    <h2 className="text-3xl font-black text-slate-700 mb-2">Page Not Found</h2>
                                    <a href="/" className="mt-4 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark">
                                        Go Home
                                    </a>
                                </div>
                            } />
                        </Routes>
                    </div>
                    <Footer />
                    <CartSidebar />
                </div>
            </Router>
        </CartProvider>
    );
}
