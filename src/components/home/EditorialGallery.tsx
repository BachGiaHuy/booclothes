'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const EditorialGallery = () => {
  const images = [
    { src: '/images/editorial-1.png', alt: 'Editorial 1', span: 'col-span-2 row-span-2', delay: 0.1 },
    { src: '/images/men-category.png', alt: 'Lifestyle', span: 'col-span-1 row-span-1', delay: 0.4 },
    { src: '/images/women-category.png', alt: 'Minimalism', span: 'col-span-1 row-span-1', delay: 0.6 },
    { src: '/images/editorial-4.png', alt: 'Editorial 4', span: 'col-span-2 row-span-1', delay: 0.4 },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-16">
          <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Nhịp sống Booclothes</span>
          <h2 className="text-5xl md:text-7xl font-serif leading-tight">
            Câu chuyện <br /> <span className="italic">Biên tập</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 md:gap-8 h-[800px] md:h-[1000px]">
           {/* Large Main Feature */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="col-span-2 row-span-2 relative group overflow-hidden bg-neutral-100"
           >
             <Image 
               src="/images/hero.png" // Reusing available high-res
               alt="Atelier Highlight" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-12">
               <p className="text-white text-xl font-serif italic tracking-widest">Atelier 2026 Collection</p>
             </div>
           </motion.div>

           {/* Side Vertical */}
           <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="col-span-2 md:col-span-1 row-span-1 md:row-span-2 relative group overflow-hidden bg-neutral-100"
           >
             <Image 
               src="/images/editorial-vertical.png" 
               alt="Textured Details" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-accent/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
           </motion.div>

           {/* Small Square Top */}
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="col-span-1 row-span-1 relative group overflow-hidden bg-neutral-100"
           >
             <Image 
               src="/images/men-category.png" 
               alt="Lifestyle" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
             />
           </motion.div>

           {/* Small Square Bottom */}
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.6 }}
             className="col-span-1 row-span-1 relative group overflow-hidden bg-neutral-100"
           >
             <Image 
               src="/images/women-category.png" 
               alt="Minimalism" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-110"
             />
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EditorialGallery;
