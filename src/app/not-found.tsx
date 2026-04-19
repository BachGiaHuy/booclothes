'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fdfcfb] flex items-center justify-center px-6 pt-32 pb-24 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-serif select-none">
          404
        </span>
      </div>

      <div className="max-w-2xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent text-[10px] font-bold uppercase tracking-[0.5em] mb-6 block">
            Lỗi đường dẫn
          </span>
          
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
            Trang không <br /> 
            <span className="italic">tồn tại</span>
          </h1>
          
          <div className="h-px w-24 bg-neutral-200 mx-auto mb-10" />
          
          <p className="text-muted font-light text-lg mb-12 max-w-md mx-auto leading-relaxed italic">
            "Sự tối giản là thước đo của sự tinh tế, nhưng trang web bạn tìm kiếm đã vượt qua cả giới hạn đó."
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/" 
              className="px-10 py-4 bg-black text-white hover:bg-neutral-800 transition-all duration-300 font-medium tracking-widest uppercase text-[10px] flex items-center gap-3"
            >
              <Home className="w-4 h-4" /> Quay lại trang chủ
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="px-10 py-4 border border-neutral-200 text-black hover:bg-neutral-50 transition-all duration-300 font-medium tracking-widest uppercase text-[10px] flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4" /> Quay lại trang trước
            </button>
          </div>
        </motion.div>

        <div className="mt-24 pt-12 border-t border-neutral-100">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            Cần hỗ trợ? <Link href="/contact" className="text-black font-bold underline">Liên hệ chúng tôi</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
