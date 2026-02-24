import { Link } from 'react-router-dom';

const footerLinks = {
    Shop: [
        { label: 'Women\'s', to: '/collections' },
        { label: 'Men\'s', to: '/collections' },
        { label: 'Accessories', to: '/collections' },
        { label: 'New Arrivals', to: '/collections' },
        { label: 'Sale', to: '/collections' },
    ],
    Help: [
        { label: 'Contact Us', to: '/contact' },
        { label: 'Size Guide', to: '/contact' },
        { label: 'Shipping Info', to: '/contact' },
        { label: 'Returns', to: '/contact' },
    ],
    Company: [
        { label: 'About Rithu Clothing', to: '/' },
        { label: 'Sustainability', to: '/' },
        { label: 'Careers', to: '/' },
        { label: 'Privacy Policy', to: '/' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 mt-12 sm:mt-24">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
                {/* Brand */}
                <div className="lg:col-span-2 col-span-2 sm:col-span-2">
                    <Link to="/" className="flex items-center gap-2.5 mb-5">
                        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-lg">diamond</span>
                        </div>
                        <span className="text-xl font-black text-white">
                            Rithu <span className="text-primary">Clothing</span>
                        </span>
                    </Link>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
                        Curated luxury fashion for the discerning individual. Premium quality, timeless style, delivered to your door.
                    </p>
                    {/* Trust badges */}
                    <div className="flex items-center gap-4 flex-wrap">
                        {[
                            { icon: 'local_shipping', label: 'Free Shipping' },
                            { icon: 'replay', label: '30-Day Returns' },
                            { icon: 'verified', label: 'Authentic' },
                        ].map(({ icon, label }) => (
                            <div key={label} className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-lg">
                                <span className="material-symbols-outlined text-primary text-base">{icon}</span>
                                <span className="text-xs font-semibold text-slate-300">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Links */}
                {Object.entries(footerLinks).map(([section, links]) => (
                    <div key={section}>
                        <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">{section}</h4>
                        <ul className="space-y-2.5">
                            {links.map(({ label, to }) => (
                                <li key={label}>
                                    <Link
                                        to={to}
                                        className="text-slate-400 text-sm hover:text-primary transition-colors"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm">
                        © 2025 Rithu Clothing. All rights reserved.
                    </p>
                    <div className="flex items-center gap-3">
                        {/* Social */}
                        {[
                            { icon: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z', label: 'Twitter' },
                            { icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z', label: 'Instagram' },
                        ].map(({ icon, label }) => (
                            <a
                                key={label}
                                href="#"
                                aria-label={label}
                                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all duration-200"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d={icon} />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
