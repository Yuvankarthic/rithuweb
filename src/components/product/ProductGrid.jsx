import ProductCard from './ProductCard';

export default function ProductGrid({ products = [], loading = false }) {
    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="animate-pulse">
                        <div className="aspect-[3/4] rounded-2xl bg-slate-200 mb-4" />
                        <div className="h-3 bg-slate-200 rounded w-1/3 mb-2" />
                        <div className="h-4 bg-slate-200 rounded w-2/3 mb-2" />
                        <div className="h-4 bg-slate-200 rounded w-1/4" />
                    </div>
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center py-20">
                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4 block">inventory_2</span>
                <h3 className="text-xl font-bold text-slate-500 mb-2">No products found</h3>
                <p className="text-slate-400">Try a different filter or browse all collections.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
