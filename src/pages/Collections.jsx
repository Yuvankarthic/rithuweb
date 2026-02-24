import { useState } from 'react';
import products from '../data/products';
import ProductGrid from '../components/product/ProductGrid';

const CATEGORIES = ['All', "Women's", "Men's", "Accessories", "Footwear"];

const SORT_OPTIONS = [
    { value: 'default', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
];

export default function Collections() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [sort, setSort] = useState('default');
    const [search, setSearch] = useState('');

    let filtered = products;

    // Filter by category
    if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Filter by search
    if (search.trim()) {
        const q = search.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags?.some(t => t.includes(q))
        );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        return 0;
    });

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            {/* Header */}
            <div className="mb-10">
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Rithu Clothing</p>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">Collections</h1>
                <p className="text-slate-500">Discover {products.length} curated pieces for every style.</p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col gap-4 mb-8">
                {/* Category Pills — scrollable on mobile */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 whitespace-nowrap flex-shrink-0 ${activeCategory === cat
                                ? 'bg-primary text-white shadow-md shadow-primary/30'
                                : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search + Sort row */}
                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search..."
                            className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm outline-none w-full sm:w-44 transition-all"
                        />
                    </div>

                    <select
                        value={sort}
                        onChange={e => setSort(e.target.value)}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm outline-none bg-white text-slate-700 font-medium cursor-pointer flex-shrink-0"
                    >
                        {SORT_OPTIONS.map(o => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results count */}
            <p className="text-sm text-slate-400 font-medium mb-6">
                Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>

            <ProductGrid products={filtered} />
        </main>
    );
}
