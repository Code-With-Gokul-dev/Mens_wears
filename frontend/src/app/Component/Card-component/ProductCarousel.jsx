'use client';
import { animate, motion, useMotionValue } from 'framer-motion'; 
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

export default function FramerDraggableCarousel({ image = [] }) {
    const [index, setIndex] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);
    const x = useMotionValue(0);

    const images = Array.isArray(image) ? image : image?.url ? [image] : [];
    const totalItems = images.length;

    useEffect(() => {
        if (!isDragging && containerRef.current && totalItems > 0) {
            const containerWidth = containerRef.current.offsetWidth || 1;
            const targetX = -index * containerWidth;
            animate(x, targetX, {
                type: 'spring',
                stiffness: 300,
                damping: 30,
            });
        }
    }, [index, x, isDragging, totalItems]);

    if (totalItems === 0) {
        return (
            <div className="w-full aspect-square bg-neutral-900 flex items-center justify-center rounded-lg text-gray-500">
                No images available
            </div>
        );
    }

    return (
        <div className="w-full lg:px-10 sm:p-4 p-2">
            <div className="flex flex-col gap-3">
                <div className="relative overflow-hidden rounded-lg" ref={containerRef}>
                    <motion.div
                        className="flex cursor-grab active:cursor-grabbing"
                        drag="x"
                        dragElastic={0.2}
                        dragMomentum={false}
                        onDragStart={() => setIsDragging(true)}
                        onDragEnd={(e, info) => {
                            setIsDragging(false);
                            const containerWidth = containerRef.current?.offsetWidth || 1;
                            const offset = info.offset.x;
                            const velocity = info.velocity.x;
                            let newIndex = index;

                            if (Math.abs(velocity) > 500) {
                                newIndex = velocity > 0 ? index - 1 : index + 1;
                            } else if (Math.abs(offset) > containerWidth * 0.3) {
                                newIndex = offset > 0 ? index - 1 : index + 1;
                            }

                            newIndex = Math.max(0, Math.min(totalItems - 1, newIndex));
                            setIndex(newIndex);
                        }}
                        style={{ x }}
                    >
                        {images.map((item, idx) => (
                            <div key={item?._id || idx} className="shrink-0 w-full aspect-square relative">
                                <Image 
                                    fill
                                    src={item?.url}
                                    alt={item?.title || "Product image"}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    priority={idx === 0}
                                    className="w-full h-full object-cover rounded-lg select-none pointer-events-none"
                                    draggable={false}
                                />
                            </div>
                        ))}
                    </motion.div>

                    {/* Left Button */}
                    <button
                        disabled={index === 0}
                        onClick={() => setIndex((i) => Math.max(0, i - 1))}
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-black/80 transition-transform z-10 
                            ${index === 0
                                ? 'opacity-0 pointer-events-none' 
                                : 'bg-white hover:scale-110 opacity-70 hover:opacity-100 cursor-pointer'
                            }`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="black" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Right Button */}
                    <button
                        disabled={index === totalItems - 1}
                        onClick={() => setIndex((i) => Math.min(totalItems - 1, i + 1))}
                        className={`absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-black/80 transition-transform z-10
                            ${index === totalItems - 1
                                ? 'opacity-0 pointer-events-none'
                                : 'bg-white hover:scale-110 opacity-70 hover:opacity-100 cursor-pointer'
                            }`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="black" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Indicators */}
                    <div className="absolute bottom-4 bg-black/80 shadow-inner shadow-white/50 p-2 rounded-full left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((item, i) => (
                            <button
                                key={item?.id || `dot-${i}`}
                                onClick={() => setIndex(i)}
                                className={`h-2 rounded-full transition-all cursor-pointer ${i === index ? 'w-8 bg-white' : 'w-2 bg-white/50'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
