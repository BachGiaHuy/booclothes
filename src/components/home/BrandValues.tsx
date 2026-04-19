'use client';

import React from 'react';
import { ShieldCheck, RefreshCw, Truck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const values = [
  {
    icon: Truck,
    title: 'Giao hàng đặc quyền',
    description: 'Miễn phí vận chuyển cho mọi đơn hàng Atelier.'
  },
  {
    icon: RefreshCw,
    title: '60 ngày đổi trả',
    description: 'Hào phóng thời gian để bạn hoàn toàn hài lòng.'
  },
  {
    icon: ShieldCheck,
    title: 'Chất lượng Atelier',
    description: 'Được chế tác thủ công với tiêu chuẩn cao nhất.'
  },
  {
    icon: Sparkles,
    title: 'Trải nghiệm cá nhân',
    description: 'Dịch vụ chăm sóc tận tâm cho riêng bạn.'
  }
];

const BrandValues = () => {
  return (
    <section className="py-20 bg-[#f8f8f8] border-y border-neutral-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {values.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-5 group px-4"
            >
              <div className="w-16 h-16 rounded-full bg-white border border-neutral-100 flex items-center justify-center shadow-sm transition-all duration-700 group-hover:border-black group-hover:bg-black group-hover:text-white group-hover:rotate-[360deg]">
                <item.icon className="w-7 h-7 stroke-[1.2px]" />
              </div>
              <div className="space-y-2">
                <h4 className="text-[14px] md:text-[15px] uppercase font-black tracking-[0.15em] text-neutral-900">
                  {item.title}
                </h4>
                <p className="text-[12px] md:text-[13px] text-neutral-500 font-medium italic leading-relaxed max-w-[200px] mx-auto">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandValues;
