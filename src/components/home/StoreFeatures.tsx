'use client';

import React from 'react';
import { ShieldCheck, Truck, Globe, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: ShieldCheck,
    title: "Chất lượng Atelier",
    desc: "Mỗi sản phẩm được kiểm duyệt khắt khe bởi các thợ may lành nghề nhất."
  },
  {
    icon: Truck,
    title: "Vận chuyển cao cấp",
    desc: "Đóng gói sang trọng và giao hàng nhanh chóng trên toàn quốc."
  },
  {
    icon: Globe,
    title: "Bền vững & Hữu cơ",
    desc: "Sử dụng 100% nguyên liệu tự nhiên để bảo vệ tương lai bền vững."
  },
  {
    icon: Award,
    title: "Thiết kế Độc bản",
    desc: "Những mẫu thiết kế giới hạn, mang đậm dấu ấn cá nhân và thời thượng."
  }
];

const StoreFeatures = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group"
            >
              <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full shadow-sm mb-6 group-hover:bg-black group-hover:text-white transition-all duration-500">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-[11px] uppercase tracking-[0.3em] font-black mb-4">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed font-light">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreFeatures;
