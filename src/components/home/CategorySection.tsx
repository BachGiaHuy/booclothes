'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const categories = [
  {
    name: "Bộ sưu tập Nam",
    image: "/images/men-category.png",
    href: "/category/men",
    description: "Sự tinh tế hiện đại cho quý ông."
  },
  {
    name: "Bộ sưu tập Nữ",
    image: "/images/women-category.png",
    href: "/category/women",
    description: "Vẻ đẹp thanh lịch cho mọi dịp."
  }
];

const CategorySection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Mua sắm theo danh mục</h2>
          <p className="text-muted font-light max-w-xl mx-auto">
            Khám phá những bộ sưu tập được chế tác tỉ mỉ, mang đến phong cách thời thượng cho tủ đồ của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <Link 
              key={category.name} 
              href={category.href}
              className="group relative overflow-hidden aspect-[16/9] md:aspect-square lg:aspect-[16/9]"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 flex flex-col items-center text-center text-white">
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-3xl md:text-4xl font-serif mb-4"
                >
                  {category.name}
                </motion.h3>
                <motion.p 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                   className="text-sm font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  {category.description}
                </motion.p>
                <motion.span 
                  className="px-6 py-2 border border-white text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-white hover:text-black transition-all transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-500"
                >
                  Khám phá
                </motion.span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
