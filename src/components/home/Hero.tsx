'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: '/images/home/hero-1.png',
    sub: 'Tuyên ngôn phong cách',
    title: 'Vẻ đẹp\nVĩnh cửu',
    desc: 'Khám phá bộ sưu tập lụa và linen cao cấp dành cho những tâm hồn trân trọng giá trị bền vững.',
    cta: 'Xem bộ sưu tập',
    link: '/san-pham'
  },
  {
    image: '/images/home/hero-2.png',
    sub: 'Chế tác thủ công',
    title: 'Từng Sợi\nTâm Huyết',
    desc: 'Sự kết hợp hoàn hảo giữa kỹ thuật may mặc truyền thống và gu thẩm mỹ đương đại.',
    cta: 'Khám phá Atelier',
    link: '/about'
  },
  {
    image: '/images/home/hero-3.png',
    sub: 'Không gian trải nghiệm',
    title: 'Tái Định Nghĩa\nSự Sang Trọng',
    desc: 'Đưa sự tối giản lên một tầm cao mới với những đường cắt may tinh xảo và sắc sảo.',
    cta: 'Mua ngay',
    link: '/category/men'
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image with slight zoom effect */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6 }}
            className="relative w-full h-full"
          >
            <Image
              src={slides[current].image}
              alt={slides[current].title}
              fill
              className="object-cover brightness-[0.85]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
          </motion.div>

          {/* Content Wrapper */}
          <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10">
            <div className="max-w-2xl text-white">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-accent font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-6 block"
              >
                {slides[current].sub}
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-6xl md:text-8xl font-serif leading-[1.1] mb-8 whitespace-pre-line"
              >
                {slides[current].title.split('\n').map((line, i) => (
                  <span key={i} className={i % 2 !== 0 ? 'italic opacity-90' : ''}>
                    {line}{i === 0 && <br />}
                  </span>
                ))}
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-white/70 text-lg md:text-xl font-light mb-12 max-w-lg leading-relaxed"
              >
                {slides[current].desc}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <Link href={slides[current].link} className="premium-button px-10 py-5 text-xs tracking-widest uppercase">
                  {slides[current].cta}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-12 z-20 flex gap-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all group"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-12 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all duration-500 rounded-full ${i === current ? 'w-12 bg-accent' : 'w-4 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
