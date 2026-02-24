import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/product/ProductCard';

const HERO_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCrw2uR9GOFudJNyLNU1MpYQSVT41TakdZ0x3C2HpfHLw8SlcTIEzIpthOgP1BHHnjSWZ8r5B_2R3lKDkCv7UBi-g8DLFK4uYmePld9xMtsKNdNBRWIGuNFLVT7H5Bhrzsvdgpo58cKcB7aj1pYxfh0dNCxQmpn-sueCtoMjy08pYN7cOyEqLys5tTkN8_QRd8vgRTCiyWgWeEFBzG1omErjMrIV3dzG-MUBmXASCFeVBH3OvSE3UFL5Q28M4il4KdQkuwyXunL4ENF";

const categories = [
    {
        label: "Women's",
        count: "1,240 Pieces",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1FwD76u-e4Dwh89-U86O_t9-9faR6v9kOEcr0x15j7XcEk2hEoE4RK1M11JQ9l_zwfDX8z2D98ZTtaYREONgwaZj79vni2MuWW9lJG6x5q42TLC7Vvk2SJfP9M7OPliih2DgGgG2vwHo0uSbp5DPy_P6JdHIvjjqI-ZQBn4YjVG5PWlGkEpk9wmst5PuVb2bwyaX52EBZ_J0E6XWy_DnY8dmn8e0tcK6BEraM5GRSCykv5ruLiRqPvY8dB27LxuwrDHG1AveJPGze",
    },
    {
        label: "Men's",
        count: "850 Pieces",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmecELy09R9a4aYw-QJhxx3VGWBwx_iioRVPiJDnMX-_6vV6VEvkDJCcqFLwhLZ3QG4EOxmuCbuR74Xa31113G51q-XZ27Wqs0JSYwHRbljZvfb3-mRZry8E07mO0nNjCLjF90cvihHzhV_ydwH58DqhpT121hKgjHs_jmJR99R-QfEtw71C9S05lxQ0IaAXABtHfBaK5RPyPVib1fjBT-eyuwqhX22G7vSGo3djTwRGyv4nIQjKGmu7U6suGknBNYfuqYIg2DiHUT",
    },
    {
        label: "Accessories",
        count: "420 Pieces",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIecN0UpOQNdfjEWchdl15ZtHHYV_UoYQrcS2ZTp9t-E5TEqMdK20wZFZxjRiv5h4K09qF72fWJ2PRg7F0PVevEjST1mG-ZDSvS7YsTUEdBm_g5hEKmYH_Jhbc34zti4mfxNmZMpr00QnWYNU7-y0xoL49fMOBLSLCBG0rBsho77Ri9OZHJ3NT7Jnwm8zETL0spc5NThIat1IY4wL03tt9Dus0-KDph3RDA2iYjB09Z-h8zLvoU7SLUqFMlqodsHpedkMZlOoKktjl",
    },
];

const trustBadges = [
    { icon: 'local_shipping', title: 'Free Shipping', desc: 'On all orders over $150' },
    { icon: 'replay', title: '30-Day Returns', desc: 'Hassle-free return policy' },
    { icon: 'verified', title: 'Authenticity Guaranteed', desc: '100% genuine products' },
    { icon: 'lock', title: 'Secure Payments', desc: 'SSL-encrypted checkout' },
];

const featured = products.slice(0, 4);

export default function Home() {
    return (
        <main>
            {/* HERO */}
            <section className="relative h-[80vh] min-h-[480px] sm:h-[90vh] sm:min-h-[560px] overflow-hidden">
                <img
                    src={HERO_BG}
                    alt="Luxury fashion boutique"
                    className="absolute inset-0 w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[8000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/85 via-bg-dark/50 to-transparent" />
                <div className="relative h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6">
                    <span className="inline-block text-primary font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-4 bg-primary/15 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full backdrop-blur-sm w-fit">
                        New Collection — 2025
                    </span>
                    <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05] max-w-2xl tracking-tight mb-4 sm:mb-6">
                        Elevate<br />
                        <span className="text-primary">Your Style.</span>
                    </h1>
                    <p className="text-slate-200 text-base sm:text-lg max-w-sm sm:max-w-md leading-relaxed mb-8 sm:mb-10">
                        Curated luxury fashion for the discerning individual. Premium quality, timeless design.
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <Link
                            to="/collections"
                            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-bold text-sm transition-all duration-200 shadow-2xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105"
                        >
                            <span>Shop Now</span>
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                        <Link
                            to="/collections"
                            className="hidden sm:flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-200"
                        >
                            View Lookbook
                        </Link>
                    </div>
                    {/* Stats */}
                    <div className="flex gap-6 sm:gap-12 mt-10 sm:mt-16">
                        {[
                            { val: '2,500+', label: 'Products' },
                            { val: '50K+', label: 'Customers' },
                            { val: '4.9★', label: 'Rating' },
                        ].map(({ val, label }) => (
                            <div key={label}>
                                <div className="text-xl sm:text-2xl font-black text-white">{val}</div>
                                <div className="text-slate-300 text-[10px] sm:text-xs font-medium">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Browse By</p>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Featured Categories</h2>
                    </div>
                    <Link to="/collections" className="text-primary font-bold flex items-center gap-1 hover:underline text-sm">
                        All Collections
                        <span className="material-symbols-outlined text-base">chevron_right</span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                    {categories.map(({ label, count, image }) => (
                        <Link
                            key={label}
                            to="/collections"
                            className="group relative h-56 sm:h-80 rounded-2xl overflow-hidden custom-shadow"
                        >
                            <img
                                src={image}
                                alt={label}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-primary/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                            <div className="absolute bottom-6 left-6">
                                <h3 className="text-white text-3xl font-black mb-1">{label}</h3>
                                <p className="text-white/70 text-sm font-medium">{count}</p>
                            </div>
                            <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-4">
                                <span className="material-symbols-outlined text-white text-base">arrow_forward</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* FEATURED PRODUCTS */}
            <section className="bg-white py-12 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Handpicked For You</p>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Top Selling Products</h2>
                        </div>
                        <Link to="/collections" className="text-primary font-bold flex items-center gap-1 hover:underline text-sm">
                            View All
                            <span className="material-symbols-outlined text-base">chevron_right</span>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                        {featured.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* BANNER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
                <div className="relative rounded-3xl overflow-hidden bg-primary">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/4" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/4" />
                    </div>
                    <div className="relative px-6 sm:px-10 py-10 sm:py-16 md:flex items-center justify-between gap-8">
                        <div>
                            <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-3">Limited Time Offer</p>
                            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-3">
                                Up to 40% Off<br />Select Styles
                            </h2>
                            <p className="text-white/70 text-base">Explore seasonal sale pieces before they're gone.</p>
                        </div>
                        <Link
                            to="/collections"
                            className="mt-8 md:mt-0 inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-2xl font-black text-sm hover:bg-primary-light transition-colors shadow-xl flex-shrink-0"
                        >
                            Shop the Sale
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* TRUST BADGES */}
            <section className="border-t border-slate-100 bg-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {trustBadges.map(({ icon, title, desc }) => (
                        <div key={title} className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="material-symbols-outlined text-primary">{icon}</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm mb-1">{title}</h4>
                                <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
