export default function ColorSelector({ colors = [], selected, onSelect }) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                    Color
                    {selected && (
                        <span className="ml-2 normal-case font-medium text-slate-700">{selected.name}</span>
                    )}
                </h3>
            </div>
            <div className="flex gap-3 flex-wrap">
                {colors.map(color => (
                    <button
                        key={color.name}
                        onClick={() => onSelect(color)}
                        title={color.name}
                        className={`w-9 h-9 rounded-full border-2 transition-all duration-200 hover:scale-110 ${selected?.name === color.name
                                ? 'border-primary ring-2 ring-offset-2 ring-primary scale-110'
                                : 'border-slate-200'
                            }`}
                        style={{ backgroundColor: color.hex }}
                    />
                ))}
            </div>
        </div>
    );
}
