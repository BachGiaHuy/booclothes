'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Safety fallback
  if (!images || images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-neutral-100 flex items-center justify-center">
        <span className="text-neutral-400 text-xs uppercase tracking-widest font-bold">Không có hình ảnh</span>
      </div>
    );
  }

  const currentImage = images[activeIndex] || images[0];

  return (
    <div className="flex flex-col-reverse md:flex-row gap-6 lg:sticky lg:top-32">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`flex-shrink-0 w-20 md:w-full aspect-[3/4] relative border-2 transition-all p-1 ${
              index === activeIndex ? 'border-accent' : 'border-transparent filter grayscale opacity-50 hover:opacity-100 hover:grayscale-0'
            }`}
          >
            <Image 
              src={img} 
              alt={`Thumbnail ${index + 1}`} 
              fill
              className="object-cover" 
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 relative aspect-[3/4] bg-neutral-50 overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full relative"
          >
            <Image
              src={currentImage}
              alt="Hình ảnh sản phẩm"
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute top-6 right-6 z-10">
           <span className="bg-black/80 backdrop-blur-md text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold">
             Premium Atelier
           </span>
        </div>
      </div>
    </div>
  );
}
