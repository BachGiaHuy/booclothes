'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Heart } from 'lucide-react';
import { formatPrice } from '../../lib/utils';
import { motion } from 'framer-motion';
import { useCart } from '../../store/useCart';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCart((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col bg-white"
    >
      {/* Image Container */}
      <Link href={`/san-pham/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-neutral-50 rounded-sm">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
        />
        
        {/* Overlay Actions - Minimalist style */}
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10">
          <button 
            onClick={handleAddToCart}
            className="w-full bg-black text-white text-[10px] uppercase font-black tracking-widest py-4 shadow-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 ml-[-10px]" />
            Thêm vào giỏ
          </button>
        </div>

        {/* Wishlist Button - Top Right */}
        <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black hover:text-white">
          <Heart className="w-4 h-4" />
        </button>
 
        {/* Badge - Minimalist */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white text-black text-[9px] font-black tracking-[0.2em] uppercase shadow-sm rounded-full">
            New
          </span>
        </div>
      </Link>
 
      {/* Details */}
      <div className="mt-6 flex flex-col space-y-2 px-1">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <span className="text-[10px] text-accent font-black uppercase tracking-[0.2em]">
              {product.category}
            </span>
            <h3 className="text-sm md:text-base font-serif text-neutral-900 mt-1 line-clamp-1">
              <Link href={`/san-pham/${product.id}`}>
                {product.name}
              </Link>
            </h3>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <p className="text-lg font-serif text-black italic">
            {formatPrice(product.price)}
          </p>
          <p className="text-xs text-neutral-400 line-through font-light">
            {formatPrice(product.price * 1.2)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
