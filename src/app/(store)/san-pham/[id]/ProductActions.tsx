'use client';

import React, { useState } from 'react';
import { useCart } from '@/store/useCart';
import { ShoppingBag, Loader2, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductActionsProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

const sizes = ['S', 'M', 'L', 'XL'];

export default function ProductActions({ product }: ProductActionsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem, setDrawerOpen } = useCart();

  const handleAddToBag = () => {
    if (!selectedSize) return;

    setAdding(true);
    
    // Simulate slight delay for premium feel
    setTimeout(() => {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: 1
      });
      setAdding(false);
      setAdded(true);
      setDrawerOpen(true);
      
      setTimeout(() => setAdded(false), 3000);
    }, 800);
  };

  return (
    <div className="space-y-10">
      {/* Size Selector */}
      <div className="space-y-5">
        <div className="flex justify-between items-end">
          <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-neutral-900">Chọn Kích thước</span>
          <button className="text-[11px] uppercase tracking-widest text-neutral-400 border-b border-neutral-100 hover:border-black transition-all pb-1 flex items-center gap-2">
            Hướng dẫn chọn size <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-5 text-[13px] font-bold border transition-all duration-500 relative group overflow-hidden ${
                selectedSize === size
                  ? 'bg-black text-white border-black shadow-lg scale-[1.02]'
                  : 'bg-white text-black border-neutral-100 hover:border-neutral-900'
              }`}
            >
              <span className="relative z-10">{size}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="space-y-4">
        <button
          onClick={handleAddToBag}
          disabled={!selectedSize || adding}
          className={`w-full py-6 text-[12px] font-bold tracking-[0.4em] uppercase transition-all duration-700 flex items-center justify-center gap-4 relative overflow-hidden group ${
            !selectedSize 
              ? 'bg-neutral-50 text-neutral-300 cursor-not-allowed' 
              : 'bg-black text-white hover:bg-neutral-900 active:scale-[0.98]'
          }`}
        >
          <AnimatePresence mode="wait">
            {adding ? (
              <motion.div
                key="adding"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-3"
              >
                <Loader2 className="w-5 h-5 animate-spin text-accent" />
                <span>Đang xử lý...</span>
              </motion.div>
            ) : added ? (
              <motion.div
                key="added"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 text-green-400"
              >
                <Check className="w-5 h-5" /> <span>Đã thêm vào giỏ hàng</span>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <ShoppingBag className="w-5 h-5" /> 
                <span className={!selectedSize ? '' : 'group-hover:translate-x-1 transition-transform'}>
                  Thêm vào túi đồ
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {!selectedSize && (
          <p className="text-[11px] text-accent text-center uppercase tracking-widest font-medium animate-pulse">
            Vui lòng chọn kích thước trước khi mua hàng
          </p>
        )}
      </div>

      {/* Delivery Info */}
      <div className="pt-6 border-t border-neutral-100 space-y-4">
        <div className="flex items-start gap-4 text-neutral-500">
           <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2" />
           <p className="text-[13px] font-light leading-relaxed">
             Miễn phí vận chuyển cho tất cả đơn hàng nội thành. Đổi trả dễ dàng trong vòng 15 ngày.
           </p>
        </div>
      </div>
    </div>
  );
}
