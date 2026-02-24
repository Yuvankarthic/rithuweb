import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
    const { getItemCount, setIsCartOpen } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);
    const count = getItemCount();
    const navigate = useNavigate();

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/collections', label: 'Collections' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-primary/10 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-primary/30 shadow-md group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-white text-lg">diamond</span>
                    </div>
                    <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900">
                        Rithu <span className="text-primary">Clothing</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-2">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
                                    ? 'bg-primary text-white shadow-md shadow-primary/30'
                                    : 'text-slate-600 hover:text-primary hover:bg-primary/8'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    {/* Cart */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative p-2.5 rounded-xl bg-primary/8 text-primary hover:bg-primary hover:text-white transition-all duration-200 group"
                        aria-label="Open cart"
                    >
                        <span className="material-symbols-outlined text-xl">shopping_bag</span>
                        {count > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary group-hover:bg-white group-hover:text-primary text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white transition-colors">
                                {count}
                            </span>
                        )}
                    </button>

                    {/* Shop Now CTA (desktop) */}
                    <button
                        onClick={() => navigate('/collections')}
                        className="hidden md:flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dark shadow-md shadow-primary/30 hover:shadow-lg hover:shadow-primary/40 transition-all duration-200"
                    >
                        <span className="material-symbols-outlined text-base">shopping_cart</span>
                        Shop Now
                    </button>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden p-2.5 rounded-xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-all"
                        onClick={() => setMenuOpen(v => !v)}
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined">
                            {menuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-primary/10 bg-white px-4 py-4 flex flex-col gap-2">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive
                                    ? 'bg-primary text-white'
                                    : 'text-slate-600 hover:bg-primary/10 hover:text-primary'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>
            )}
        </header>
    );
}
