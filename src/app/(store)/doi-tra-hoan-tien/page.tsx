'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, ShieldCheck, CreditCard, AlertCircle } from 'lucide-react';

const ReturnsPage = () => {
  const policies = [
    {
      icon: RefreshCcw,
      title: 'Đổi trả 14 ngày',
      desc: 'Quý khách có thể đổi hoặc trả lại sản phẩm trong vòng 14 ngày kể từ ngày nhận hàng với bất kỳ lý do gì.'
    },
    {
      icon: ShieldCheck,
      title: 'Điều kiện Sản phẩm',
      desc: 'Sản phẩm phải còn nguyên mác (tag), chưa qua sử dụng, chưa qua giặt tẩy và không có mùi lạ.'
    },
    {
      icon: CreditCard,
      title: 'Hoàn tiền Nhanh chóng',
      desc: 'Tiền sẽ được hoàn lại qua phương thức thanh toán ban đầu của quý khách trong vòng 7 ngày làm việc.'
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
          <span className="text-accent text-[12px] font-bold uppercase tracking-[0.4em] mb-4 block">Dịch vụ hậu mãi</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Đổi trả & Hoàn tiền</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Sự hài lòng của bạn là ưu tiên hàng đầu của chúng tôi. Nếu sản phẩm không đạt kỳ vọng, Booclothes luôn sẵn sàng hỗ trợ bạn thay đổi.
          </p>
        </motion.div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {policies.map((policy, index) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 border border-neutral-100 shadow-sm flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 text-accent mb-6">
                <policy.icon className="w-full h-full stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-serif mb-4 uppercase tracking-widest">{policy.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed font-light">{policy.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Detailed Policies */}
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white p-12 md:p-16 border border-neutral-100 shadow-sm"
          >
            <h2 className="text-3xl font-serif mb-12 flex items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-neutral-900 text-white text-xs flex items-center justify-center font-bold">01</span>
              Quy trình Đổi trả
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '1', title: 'Liên hệ Hỗ trợ', content: 'Gửi yêu cầu qua Email hoặc gọi Hotline CSKH.' },
                { step: '2', title: 'Đóng gói', content: 'Đặt sản phẩm vào hộp ban đầu kèm theo hóa đơn.' },
                { step: '3', title: 'Gửi hàng', content: 'Nhân viên vận chuyển sẽ đến thu hồi tại địa chỉ của bạn.' },
                { step: '4', title: 'Xác nhận', content: 'Booclothes nhận hàng và thực hiện đổi/hoàn tiền.' }
              ].map((item) => (
                <div key={item.step} className="relative">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-300 mb-2">Bước {item.step}</h4>
                  <p className="text-sm font-bold mb-2">{item.title}</p>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">{item.content}</p>
                  {item.step !== '4' && <div className="hidden md:block absolute top-[1.2rem] -right-4 w-8 h-px bg-neutral-100" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Refund Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-900 text-white p-12 md:p-16"
            >
              <h3 className="text-2xl font-serif mb-8 border-b border-white/10 pb-6 uppercase tracking-widest">Phương thức Hoàn tiền</h3>
              <ul className="space-y-6">
                <li className="flex justify-between items-center text-sm border-b border-white/5 pb-4 font-light">
                  <span>Chuyển khoản Ngân hàng</span>
                  <span className="text-accent font-bold">3 - 5 Ngày làm việc</span>
                </li>
                <li className="flex justify-between items-center text-sm border-b border-white/5 pb-4 font-light">
                  <span>Thanh toán thẻ (Visa/Master)</span>
                  <span className="text-accent font-bold">5 - 7 Ngày làm việc</span>
                </li>
                <li className="flex justify-between items-center text-sm border-b border-white/5 pb-4 font-light">
                  <span>Ví điện tử (Momo/ZaloPay)</span>
                  <span className="text-accent font-bold">Trong vòng 24 Giờ</span>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-accent/5 p-12 md:p-16 border border-accent/10"
            >
              <h3 className="text-2xl font-serif mb-8 text-accent uppercase tracking-widest italic">Lưu ý Quan trọng</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="text-sm font-light leading-relaxed">
                    Sản phẩm trong chương trình <span className="font-bold">KHUYẾN MÃI TRÊN 50%</span> hoặc <span className="font-bold">QUÀ TẶNG KÈM</span> sẽ không được áp dụng chính sách đổi trả, ngoại trừ lỗi từ nhà sản xuất.
                  </p>
                </div>
                <div className="flex gap-4">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="text-sm font-light leading-relaxed">
                    Chi phí vận chuyển khi đổi hàng sẽ do Booclothes chi trả 100% nếu sản phẩm có lỗi kỹ thuật hoặc giao sai mẫu. Các trường hợp khác, quý khách vui lòng thanh toán phí ship 2 chiều.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPage;
