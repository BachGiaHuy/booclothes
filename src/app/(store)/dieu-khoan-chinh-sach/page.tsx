'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, FileText, UserPlus, EyeOff } from 'lucide-react';

const PoliciesPage = () => {
  const sections = [
    {
      id: 'privacy',
      icon: Shield,
      title: 'Chính sách Bảo mật',
      content: [
        'Tại Booclothes, chúng tôi cam kết bảo vệ thông tin cá nhân của bạn. Thông tin được thu thập chỉ phục vụ cho mục đích xử lý đơn hàng và cải thiện trải nghiệm mua sắm.',
        'Chúng tôi sử dụng các tiêu chuẩn mã hóa SSL 256-bit cao nhất để đảm bảo mọi giao dịch thanh toán của bạn luôn được bảo mật tuyệt đối.',
        'Booclothes cam kết không chia sẻ dữ liệu của khách hàng cho bất kỳ bên thứ ba nào vì mục đích thương mại.'
      ]
    },
    {
      id: 'terms',
      icon: FileText,
      title: 'Điều khoản Dịch vụ',
      content: [
        'Bằng việc truy cập và mua sắm tại Booclothes, bạn đồng ý tuân thủ các điều kiện sử dụng, bao gồm chính sách giá cả, thanh toán và vận chuyển.',
        'Chúng tôi có quyền từ chối cung cấp dịch vụ hoặc hủy đơn hàng trong trường hợp phát hiện dấu hiệu gian lận hoặc vi phạm các quy định cộng đồng.',
        'Mọi quyền sở hữu trí tuệ đối với hình ảnh và nội dung trên website đều thuộc về Booclothes Atelier.'
      ]
    },
    {
      id: 'cookies',
      icon: Lock,
      title: 'Chính sách Cookie',
      content: [
        'Website sử dụng Cookie để ghi nhớ tùy chọn của bạn và phân tích lưu lượng truy cập, giúp chúng tôi tối ưu hóa hiệu suất website.',
        'Bạn có thể tùy chỉnh cài đặt Cookie trong trình duyệt của mình bất cứ lúc nào.'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24 border-b border-neutral-100 pb-20"
        >
          <span className="text-accent text-[12px] font-bold uppercase tracking-[0.5em] mb-4 block">Pháp lý & Quyền riêng tư</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Điều khoản & Chính sách</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Chúng tôi minh bạch trong mọi quy trình để bạn hoàn toàn yên tâm khi đồng hành cùng Booclothes.
          </p>
        </motion.div>

        {/* content sections */}
        <div className="space-y-32">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row gap-12 md:gap-24 items-start"
            >
              <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                  <section.icon className="w-8 h-8 text-neutral-400 stroke-[1]" />
                </div>
                <h2 className="text-2xl font-serif mb-4 uppercase tracking-wider">{section.title}</h2>
                <div className="w-12 h-0.5 bg-accent" />
              </div>
              
              <div className="md:w-2/3 space-y-8">
                {section.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-neutral-500 leading-[1.8] font-light text-[17px]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-40 p-12 bg-neutral-900 text-white rounded-sm text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <h3 className="text-xl font-serif mb-4 relative z-10 italic">Lần cập nhật cuối: 15 tháng 04, 2026</h3>
          <p className="text-white/60 text-sm font-light relative z-10 max-w-md mx-auto leading-relaxed">
            Nếu bạn có bất kỳ thắc mắc nào về các điều khoản trên, vui lòng liên hệ bộ phận pháp lý của chúng tôi tại <span className="text-accent underline">legal@booclothes.com</span>.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PoliciesPage;
