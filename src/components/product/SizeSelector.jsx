export default function SizeSelector({ sizes = [], selected, onSelect }) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Select Size</h3>
                <button className="text-xs text-primary font-bold hover:underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2.5">
                {sizes.map(size => (
                    <button
                        key={size}
                        onClick={() => onSelect(size)}
                        className={`px-5 py-2 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${selected === size
                                ? 'border-primary bg-primary/10 text-primary shadow-sm'
                                : 'border-slate-200 text-slate-700 hover:border-primary hover:text-primary'
                            }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
}
