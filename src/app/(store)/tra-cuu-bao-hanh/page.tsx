'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calendar, 
  Hash, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  Search, 
  Award, 
  FileText,
  Clock 
} from 'lucide-react';
import { checkWarranty } from './actions';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const WarrantyPage = () => {
  const [lookupValue, setLookupValue] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warranty, setWarranty] = useState<any>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setWarranty(null);

    const result = await checkWarranty(lookupValue, phone);
    
    if (result.error) {
      setError(result.error);
    } else {
      setWarranty(result.warranty);
    }
    setLoading(false);
  };

  const isExpired = warranty && new Date(warranty.endDate) < new Date();

  return (
    <div className="min-h-screen bg-[#fafafa] pt-52 pb-32 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="text-accent text-[12px] font-bold uppercase tracking-[0.4em] mb-4 block underline underline-offset-8 decoration-accent/30">Cam kết chất lượng</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Đặc quyền bảo hành</h1>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Mỗi sản phẩm từ Booclothes Atelier đều đi kèm với một lời cam kết về độ bền và sự hoàn mỹ. Tra cứu trạng thái bảo hành của bạn bên dưới.
          </p>
        </motion.div>
        
        {/* Modern Search Form */}
        <div className="bg-white p-10 md:p-16 border border-neutral-100 shadow-2xl max-w-2xl mx-auto mb-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
          
          <form onSubmit={handleCheck} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-black text-neutral-400 block ml-1">Mã Serial / Đơn hàng</label>
                <div className="relative group">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-200 group-focus-within:text-accent transition-colors" />
                  <input 
                    type="text" 
                    value={lookupValue}
                    onChange={(e) => setLookupValue(e.target.value)}
                    placeholder="BC-XXXXXX"
                    required
                    className="w-full bg-neutral-50 px-12 py-4 text-sm focus:ring-1 focus:ring-accent outline-none border border-neutral-50 hover:border-neutral-200 transition-all font-light"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-black text-neutral-400 block ml-1">Số điện thoại</label>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-200 group-focus-within:text-accent transition-colors" />
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    required
                    className="w-full bg-neutral-50 px-12 py-4 text-sm focus:ring-1 focus:ring-accent outline-none border border-neutral-50 hover:border-neutral-200 transition-all font-light"
                  />
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full premium-button py-5 text-xs tracking-[0.3em] font-black uppercase disabled:opacity-50 group overflow-hidden"
            >
              <span className="relative z-10">{loading ? 'Hệ thống đang đối soát...' : 'Kích hoạt tra cứu'}</span>
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
            </button>
          </form>
          
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-4 bg-red-50 text-red-500 text-xs flex items-center gap-3 border border-red-100 italic"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Certificate Style Results */}
        <AnimatePresence mode="wait">
          {warranty && (
            <motion.div 
              key={warranty.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className={cn(
                "p-1 bg-white shadow-2xl transition-all duration-700",
                isExpired ? "grayscale" : ""
              )}>
                <div className="border border-neutral-100 p-8 md:p-20 relative overflow-hidden bg-[#fffdfa]">
                  {/* Watermark Background */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                    <Award className="w-[500px] h-[500px] rotate-12" />
                  </div>

                  {/* Status Stamp */}
                  <div className="absolute top-12 right-12 md:top-20 md:right-20">
                    <div className={cn(
                      "w-40 h-40 rounded-full border-4 flex flex-col items-center justify-center -rotate-12 transition-colors",
                      isExpired ? "border-red-500/20 text-red-500/40" : "border-accent/40 text-accent/60"
                    )}>
                      <p className="text-[10px] font-black uppercase tracking-widest mb-1 italic">Booclothes</p>
                      <p className="text-xl font-serif font-bold uppercase">{isExpired ? 'Hết hạn' : 'Hợp lệ'}</p>
                      <p className="text-[8px] font-bold mt-1">ATELIER SEAL</p>
                    </div>
                  </div>

                  {/* Certificate Content */}
                  <div className="relative z-10">
                    <div className="mb-20 text-center md:text-left">
                       <h3 className="text-[10px] uppercase tracking-[0.5em] text-accent font-black mb-6">Chứng bản bảo hành điện tử</h3>
                       <h2 className="text-4xl md:text-6xl font-serif mb-4 italic text-neutral-900">{warranty.product.name}</h2>
                       <div className="w-24 h-0.5 bg-neutral-900 mx-auto md:mx-0" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
                      <div className="space-y-10 text-center md:text-left">
                        <div>
                          <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Mã định danh sản phẩm</span>
                          <p className="text-xl font-medium tracking-widest">{warranty.serialNumber}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Thời gian hiệu lực</span>
                          <div className="flex flex-col gap-2">
                             <div className="flex items-center gap-4 justify-center md:justify-start">
                               <Calendar className="w-4 h-4 text-accent" />
                               <span className="text-sm">Bắt đầu: {new Date(warranty.startDate).toLocaleDateString('vi-VN')}</span>
                             </div>
                             <div className={cn(
                               "flex items-center gap-4 justify-center md:justify-start",
                               isExpired ? "text-red-500" : "text-black"
                             )}>
                               <Clock className="w-4 h-4 transition-colors" />
                               <span className="text-sm font-bold underline underline-offset-4 decoration-current">Hết hạn: {new Date(warranty.endDate).toLocaleDateString('vi-VN')}</span>
                             </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-neutral-50 p-10 border border-neutral-100 flex flex-col items-center justify-center text-center space-y-6">
                        <ShieldCheck className={cn(
                          "w-16 h-16 transition-colors",
                          isExpired ? "text-red-300" : "text-accent"
                        )} />
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Thông tin đặc quyền</h4>
                          <p className="text-xs text-neutral-500 font-light leading-relaxed italic">
                            {isExpired 
                              ? "Thời hạn bảo hành miễn phí của sản phẩm đã kết thúc. Quý khách vui lòng liên hệ bộ phận hỗ trợ để được báo giá sửa chữa ưu đãi."
                              : "Đặc quyền bảo hành miễn phí áp dụng cho tất cả các lỗi từ nhà sản xuất, bao gồm chất liệu vải và các chi tiết thêu may."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer Signature */}
                    <div className="flex flex-col md:flex-row justify-between items-end pt-12 border-t border-neutral-100 gap-8">
                       <div className="flex items-center gap-6">
                         <div className="w-12 h-12 bg-neutral-900 rounded-sm flex items-center justify-center">
                            <FileText className="w-6 h-6 text-white opacity-40" />
                         </div>
                         <div>
                            <p className="text-[10px] text-neutral-400 uppercase tracking-widest">Đơn hàng liên kết</p>
                            <p className="text-xs font-bold font-mono italic">#{warranty.order.id.slice(-8).toUpperCase()}</p>
                         </div>
                       </div>
                       <div className="text-right">
                          <p className="text-[11px] font-serif italic text-neutral-400">Booclothes Atelier Verification Support</p>
                          <p className="text-xs font-black uppercase tracking-[0.2em] mt-1">1900 8888</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms Links */}
              <div className="mt-16 text-center space-x-12">
                <button className="text-[10px] uppercase font-bold tracking-widest text-accent hover:underline decoration-accent/30 underline-offset-8">Gửi yêu cầu bảo hành</button>
                <button className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 hover:text-black hover:underline underline-offset-8">Chính sách bảo hành bản đầy đủ</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WarrantyPage;
