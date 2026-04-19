'use client';

import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '@/store/useCart';
import { formatPrice } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="text-2xl font-serif">Giỏ hàng</h2>
                <span className="text-sm text-muted">({items.length} sản phẩm)</span>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-neutral-300" />
                  </div>
                  <p className="text-muted font-light">Giỏ hàng của bạn đang trống.</p>
                  <button 
                    onClick={onClose}
                    className="text-accent text-base font-bold uppercase tracking-widest border-b border-accent"
                  >
                    Tiếp tục mua sắm
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4">
                    <div className="relative w-20 h-24 bg-neutral-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-base font-medium">{item.name}</h3>
                          <button 
                            onClick={() => removeItem(item.id, item.size, item.color)}
                            className="text-neutral-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[12px] text-muted uppercase tracking-widest mt-1">
                          {item.size && `Size: ${item.size}`} {item.color && `| Màu: ${item.color}`}
                        </p>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-neutral-200">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
                            className="p-1 hover:bg-neutral-50 px-2"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm px-2 min-w-[2rem] text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
                            className="p-1 hover:bg-neutral-50 px-2"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-base font-medium">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t bg-neutral-50 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-base text-muted uppercase tracking-widest">Tạm tính</span>
                  <span className="text-2xl font-serif">{formatPrice(getTotalPrice())}</span>
                </div>
                <p className="text-[12px] text-neutral-400 text-center uppercase tracking-widest font-medium">
                  Phí vận chuyển và thuế được tính khi thanh toán
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <Link 
                    href="/thanh-toan" 
                    onClick={onClose}
                    className="w-full premium-button py-4 text-sm tracking-[0.2em] uppercase text-center"
                  >
                    Thanh toán bảo mật
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
