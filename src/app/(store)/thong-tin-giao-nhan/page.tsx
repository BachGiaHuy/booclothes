'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Globe, Clock, Package } from 'lucide-react';

const ShippingPage = () => {
  const shippingMethods = [
    {
      icon: Truck,
      title: 'Giao hàng Tiêu chuẩn',
      desc: 'Miễn phí cho đơn hàng từ 1.000.000đ. Thời gian dự kiến: 2-4 ngày làm việc.',
      price: '30.000đ'
    },
    {
      icon: Clock,
      title: 'Giao hàng Hỏa tốc',
      desc: 'Áp dụng cho khu vực nội thành TP.HCM & Hà Nội. Nhận hàng trong vòng 4 giờ.',
      price: '50.000đ'
    },
    {
      icon: Globe,
      title: 'Giao hàng Quốc tế',
      desc: 'Vận chuyển toàn cầu thông qua DHL/Fedex. Thời gian: 7-15 ngày.',
      price: 'Liên hệ'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-accent text-[12px] font-bold uppercase tracking-[0.4em] mb-4 block">Hỗ trợ khách hàng</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Thông tin giao nhận</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Booclothes cam kết mang đến trải nghiệm vận chuyển nhanh chóng, an toàn và chuyên nghiệp nhất cho mọi đơn hàng của bạn.
          </p>
        </motion.div>

        {/* Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {shippingMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 border border-neutral-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center mb-8 border border-neutral-100 group-hover:bg-black group-hover:text-white transition-colors duration-500">
                <method.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif mb-4">{method.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-6 font-light">{method.desc}</p>
              <div className="mt-auto pt-6 border-t border-neutral-50 w-full text-sm font-bold tracking-widest uppercase text-accent">
                {method.price}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Info Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white p-12 md:p-20 border border-neutral-100 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">01. Thời gian xử lý</h4>
                <p className="text-neutral-600 leading-relaxed font-light italic border-l-2 border-accent pl-6">
                  Mọi đơn hàng được đặt trước 14:00 sẽ được xử lý và bàn giao cho đơn vị vận chuyển ngay trong ngày. Các đơn hàng sau 14:00 sẽ được xử lý vào ngày làm việc tiếp theo.
                </p>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">02. Theo dõi vận đơn</h4>
                <p className="text-neutral-600 leading-relaxed font-light">
                  Ngay sau khi đơn hàng được gửi đi, Booclothes sẽ gửi cho bạn một email/SMS kèm theo mã vận đơn. Bạn có thể tra cứu trạng thái đơn hàng trực tiếp tại website của chúng tôi hoặc website của đối tác vận chuyển.
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
               <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">03. Đối tác vận chuyển</h4>
                <div className="flex flex-wrap gap-8 opacity-40">
                  <div className="text-[12px] font-bold tracking-widest uppercase">Giao Hàng Nhanh</div>
                  <div className="text-[12px] font-bold tracking-widest uppercase">Giao Hàng Tiết Kiệm</div>
                  <div className="text-[12px] font-bold tracking-widest uppercase">DHL Express</div>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">04. Lưu ý khi nhận hàng</h4>
                <p className="text-neutral-600 leading-relaxed font-light">
                  Vui lòng kiểm tra kỹ bao bì và sản phẩm trước khi ký nhận. Nếu có bất kỳ dấu hiệu hư hỏng hoặc thiếu hụt, quý khách vui lòng từ chối nhận hàng và liên hệ ngay với bộ phận CSKH qua hotline: <span className="font-bold">1900 8888</span>.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ShippingPage;
