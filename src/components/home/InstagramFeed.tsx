'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

// Custom SVG for Instagram to ensure compatibility across library versions
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const feed = [
  {
    image: '/images/home/insta-1.png',
    user: '@hoang.duong',
    text: 'Form dáng cực kỳ ưng ý, vải linen mặc rất mát và sang trọng. Sẽ còn ủng hộ Booclothes dài dài!'
  },
  {
    image: '/images/home/insta-2.png',
    user: '@linh.chi.98',
    text: 'Váy mặc đi làm hay đi chơi đều ổn. Chất liệu tự nhiên thân thiện với làn da cực kỳ.'
  },
  {
    image: '/images/home/insta-3.png',
    user: '@atelier.vibes',
    text: 'Đóng gói cực kỳ cao cấp, cảm giác như bóc quà vậy. Thêm 10 điểm cho dịch vụ chăm sóc khách hàng.'
  },
  {
    image: '/images/home/insta-4.png',
    user: '@minh.ngoc.studio',
    text: 'Cặp đôi linen cho buổi hẹn hò cuối tuần. Minimalist nhưng không bao giờ lỗi mốt.'
  }
];

const InstagramFeed = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px] block">
            Kết nối cùng chúng tôi
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">Khoảnh khắc <span className="italic">Atelier</span></h2>
          <p className="text-neutral-500 font-light max-w-lg mx-auto italic text-sm">
            Chia sẻ phong cách của bạn với hashtag <span className="text-black font-bold">#BooclothesAtelier</span> để được vinh danh trên trang chủ.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {feed.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col space-y-4"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden rounded-sm bg-neutral-100">
                <Image 
                  src={item.image} 
                  alt={`Social post by ${item.user}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Heart className="w-5 h-5 fill-white" />
                    <span className="text-sm">2.4k</span>
                  </div>
                  <InstagramIcon className="w-6 h-6" />
                </div>
              </div>

              {/* Testimonial */}
              <div className="px-1 text-center lg:text-left">
                <p className="text-[12px] font-black uppercase tracking-widest text-black mb-2">{item.user}</p>
                <p className="text-[13px] text-neutral-600 font-light leading-relaxed italic">
                  "{item.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <a 
              href="https://instagram.com/booclothes" 
              target="_blank"
              className="inline-flex items-center gap-3 px-12 py-5 bg-black text-white text-[10px] tracking-[0.3em] uppercase font-black hover:bg-neutral-800 transition-all shadow-xl"
            >
              <InstagramIcon className="w-4 h-4" />
              Theo dõi trên Instagram
            </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
