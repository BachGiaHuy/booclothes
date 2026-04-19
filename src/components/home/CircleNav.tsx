'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const quickLinks = [
  { name: 'Sản phẩm mới', icon: '/images/home/nav-new.png', href: '/category/new' },
  { name: 'Áo thun', icon: '/images/home/nav-tee.png', href: '/category/t-shirts' },
  { name: 'Sơ mi', icon: '/images/home/nav-shirt.png', href: '/category/shirts' },
  { name: 'Quần', icon: '/images/home/nav-pants.png', href: '/category/pants' },
  { name: 'Phụ kiện', icon: '/images/home/nav-acc.png', href: '/category/accessories' },
  { name: 'Ưu đãi', icon: '/images/home/nav-sale.png', href: '/category/sale', highlight: true },
];

const CircleNav = () => {
  return (
    <section className="py-12 bg-white overflow-hidden border-b border-neutral-50">
      <div className="container mx-auto px-6">
        <div className="flex items-start justify-between md:justify-center gap-6 md:gap-16 overflow-x-auto no-scrollbar pb-4">
          {quickLinks.map((item, index) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="flex flex-col items-center gap-3 min-w-[100px] md:min-w-[120px] group"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative w-16 h-16 md:w-24 md:h-24 rounded-full border-2 p-1 transition-all duration-300 ${item.highlight ? 'border-accent p-1.5 shadow-lg shadow-accent/10' : 'border-neutral-100 group-hover:border-black'}`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white relative">
                  <Image 
                    src={item.icon} 
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={index < 3}
                  />
                  {item.highlight && (
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                  )}
                </div>
              </motion.div>
              <span className={`text-[11px] md:text-sm uppercase tracking-widest font-black text-center transition-colors duration-300 ${item.highlight ? 'text-accent' : 'text-neutral-500 group-hover:text-black'}`}>
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CircleNav;
