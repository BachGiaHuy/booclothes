'use client';

import React, { useState } from 'react';
import { Search, Package, CheckCircle2, Truck, Clock, AlertCircle, MapPin, ChevronRight } from 'lucide-react';
import { getOrderTracking } from './actions';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const TrackingPage = () => {
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<any>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);

    const result = await getOrderTracking(orderId);
    
    if (result.error) {
      setError(result.error);
    } else {
      setOrder(result.order);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pt-52 pb-32 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="text-accent text-[12px] font-bold uppercase tracking-[0.4em] mb-4 block">Hành trình đơn hàng</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Theo dõi vận chuyển</h1>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Nhập mã đơn hàng của bạn để cập nhật trạng thái vận chuyển thời gian thực từ Booclothes Atelier.
          </p>
        </motion.div>
        
        {/* Search Form - Premium Look */}
        <div className="max-w-xl mx-auto mb-24 relative">
          <form onSubmit={handleTrack} className="flex gap-4 p-2 bg-white border border-neutral-100 shadow-xl focus-within:border-accent transition-colors">
            <div className="flex-1 flex items-center px-6 gap-4">
              <Search className="w-5 h-5 text-neutral-300" />
              <input 
                type="text" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Ví dụ: #A103D181"
                required
                className="w-full py-4 text-base outline-none bg-transparent placeholder:text-neutral-200 font-light"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all disabled:opacity-50"
            >
              {loading ? 'Đang tìm...' : 'Tra cứu'}
            </button>
          </form>
          
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="absolute inset-x-0 -bottom-16 p-4 bg-red-50 text-red-500 text-sm flex items-center gap-3 border border-red-100"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results with Enhanced UI */}
        <AnimatePresence mode="wait">
          {order && (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Info Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-10 border border-neutral-100 shadow-sm rounded-sm">
                  <span className="text-accent text-[10px] font-bold uppercase tracking-widest mb-4 block underline underline-offset-8 decoration-accent/30">Thông tin cơ bản</span>
                  <h2 className="text-3xl font-serif mb-6 italic">#{order.id.slice(-8).toUpperCase()}</h2>
                  
                  <div className="space-y-6 pt-6 border-t border-neutral-50">
                    <div>
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Trạng thái</span>
                      <p className="text-sm font-bold text-black uppercase tracking-widest">
                        {order.status === 'delivered' ? 'Đã giao thành công' :
                         order.status === 'shipping' ? 'Đang trong quá trình giao' : 'Đang xử lý tại kho'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Ngày đặt hàng</span>
                      <p className="text-sm border-l-2 border-accent/20 pl-4 italic">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900 text-white p-10 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Truck className="w-20 h-20" />
                  </div>
                  <h3 className="text-xl font-serif mb-4 relative z-10 italic">Thời gian dự kiến</h3>
                  <p className="text-sm text-white/60 font-light leading-relaxed mb-6">
                    Đơn hàng thường mất từ 2-4 ngày làm việc để đến tay khách hàng trên toàn quốc.
                  </p>
                  <div className="flex items-center gap-4 text-accent font-bold tracking-widest text-xs uppercase">
                    1-2 Ngày <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Timeline Section */}
              <div className="lg:col-span-8">
                <div className="bg-white p-12 border border-neutral-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl font-serif mb-12 flex items-center gap-4">
                      <Clock className="w-6 h-6 text-accent" />
                      Lịch sử vận chuyển
                    </h3>

                    <div className="space-y-16 relative before:absolute before:inset-y-0 before:left-[23px] before:w-px before:bg-neutral-100">
                      {order.trackingUpdates.map((update: any, index: number) => (
                        <motion.div 
                          key={update.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="relative pl-16 group"
                        >
                          <div className={cn(
                            "absolute left-0 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 z-20",
                            index === 0 ? "bg-accent text-white" : "bg-neutral-50 text-neutral-300"
                          )}>
                            {index === 0 ? <Truck className="w-5 h-5 flex-shrink-0" /> : <Package className="w-4 h-4 flex-shrink-0" />}
                          </div>

                          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
                            <div>
                              <h4 className={cn(
                                "text-sm font-black uppercase tracking-[0.2em]",
                                index === 0 ? "text-accent" : "text-neutral-400"
                              )}>
                                {update.status}
                              </h4>
                              <p className={cn(
                                "text-base font-light mt-1 max-w-lg leading-relaxed",
                                index === 0 ? "text-black" : "text-neutral-500"
                              )}>
                                {update.description}
                              </p>
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] uppercase tracking-widest text-neutral-300 mb-1">{new Date(update.createdAt).toLocaleDateString('vi-VN')}</p>
                               <p className="text-xs font-bold text-neutral-400">{new Date(update.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                      
                      {/* Final Step if delivered */}
                      {order.status === 'delivered' && (
                        <div className="relative pl-16">
                           <div className="absolute left-0 w-12 h-12 rounded-full border-4 border-white bg-green-500 text-white flex items-center justify-center shadow-lg z-20">
                              <CheckCircle2 className="w-5 h-5" />
                           </div>
                           <div>
                             <h4 className="text-sm font-black uppercase tracking-[0.2em] text-green-600">Giao hàng hoàn tất</h4>
                             <p className="text-base font-light mt-1 text-green-700 italic">Kiện hàng đã được ký nhận thành công.</p>
                           </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TrackingPage;
