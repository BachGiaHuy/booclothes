'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-white">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-8 block"
          >
            Đặc quyền thành viên
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif mb-12 leading-tight"
          >
            Đăng ký nhận bản tin để không <br /> bỏ lỡ các <span className="italic">Bộ sưu tập mới</span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
          >
            <input 
              type="email" 
              placeholder="Địa chỉ email của bạn"
              className="flex-1 bg-neutral-50 px-8 py-5 text-sm outline-none border border-neutral-100 focus:border-black transition-all rounded-sm placeholder:text-neutral-300"
            />
            <button className="px-12 py-5 bg-black text-white hover:bg-neutral-800 transition-all font-bold tracking-widest uppercase text-[10px] shadow-2xl">
              Tham gia ngay
            </button>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 text-[10px] text-muted uppercase tracking-widest"
          >
            * Nhận Voucher 10% cho đơn hàng đầu tiên của bạn.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
