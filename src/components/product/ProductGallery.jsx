import { useState } from 'react';

export default function ProductGallery({ images = [], name = '' }) {
    const [activeIdx, setActiveIdx] = useState(0);

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
                <img
                    src={images[activeIdx]}
                    alt={`${name} - view ${activeIdx + 1}`}
                    className="w-full h-full object-cover transition-all duration-500"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIdx(idx)}
                            className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 ${idx === activeIdx
                                    ? 'border-primary ring-2 ring-primary/30 opacity-100'
                                    : 'border-slate-200 opacity-60 hover:opacity-90 hover:border-primary/50'
                                }`}
                        >
                            <img
                                src={img}
                                alt={`${name} thumbnail ${idx + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
