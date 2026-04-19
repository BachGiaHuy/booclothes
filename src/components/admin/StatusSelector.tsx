'use client';

import React, { useState } from 'react';
import { updateOrderStatus } from '@/app/admin/orders/actions';
import { Check, ChevronDown, Loader2, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const statuses = [
  { id: 'pending', label: 'Đang xử lý', color: 'bg-neutral-900', desc: 'Đã nhận đơn' },
  { id: 'processing', label: 'Đang chuẩn bị', color: 'bg-blue-600', desc: 'Đóng gói hàng' },
  { id: 'shipping', label: 'Đang giao hàng', color: 'bg-amber-600', desc: 'Đã bàn giao' },
  { id: 'delivered', label: 'Đã giao hàng', color: 'bg-green-600', desc: 'Giao thành công' },
  { id: 'cancelled', label: 'Đã hủy', color: 'bg-red-600', desc: 'Hủy đơn hàng' }
];

interface StatusSelectorProps {
  orderId: string;
  currentStatus: string;
  isCompact?: boolean;
}

export const StatusSelector = ({ orderId, currentStatus, isCompact = false }: StatusSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(currentStatus);
  const [pendingStatus, setPendingStatus] = useState<string | null>(null);

  const handleUpdate = async (newStatus: string) => {
    if (newStatus === status) return;
    
    // If cancelling, show confirmation first
    if (newStatus === 'cancelled') {
      setPendingStatus(newStatus);
      setIsOpen(false);
      return;
    }

    executeStatusUpdate(newStatus);
  };

  const executeStatusUpdate = async (newStatus: string) => {
    setLoading(true);
    const result = await updateOrderStatus(orderId, newStatus);
    
    if (result.success) {
      setStatus(newStatus);
      setIsOpen(false);
      setPendingStatus(null);
    } else {
      alert(result.error);
    }
    setLoading(false);
  };

  const currentStatusObj = statuses.find(s => s.id === status) || statuses[0];
  const isCancelled = status === 'cancelled';

  return (
    <>
      <div className="relative">
        <button 
          onClick={() => !isCancelled && setIsOpen(!isOpen)}
          disabled={loading || isCancelled}
          className={cn(
            "flex items-center gap-3 bg-white border border-neutral-100 shadow-sm transition-all rounded-sm",
            isCompact ? "px-4 py-2 min-w-[160px]" : "px-6 py-3 min-w-[200px]",
            loading ? "opacity-70" : "hover:border-neutral-300",
            isCancelled ? "cursor-not-allowed opacity-100 bg-neutral-50" : "cursor-pointer"
          )}
        >
          <span className={cn("w-2 h-2 rounded-full", currentStatusObj.color)} />
          <span className={cn(
            "flex-1 text-left font-black uppercase tracking-widest",
            isCompact ? "text-[9px]" : "text-xs"
          )}>
            {currentStatusObj.label}
          </span>
          {!isCancelled && (
            loading ? <Loader2 className="w-4 h-4 animate-spin text-neutral-300" /> : <ChevronDown className="w-4 h-4 text-neutral-300" />
          )}
        </button>

        {isOpen && !isCancelled && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-100 shadow-2xl z-50 py-2 animate-fade-in min-w-[220px]">
            {statuses.map((s) => (
              <button
                key={s.id}
                onClick={() => handleUpdate(s.id)}
                className="w-full px-6 py-3 flex items-center gap-3 hover:bg-neutral-50 transition-colors text-left"
              >
                <span className={cn("w-2 h-2 rounded-full", s.color)} />
                <div className="flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest">{s.label}</p>
                  <p className="text-[8px] text-muted uppercase tracking-[0.2em]">{s.desc}</p>
                </div>
                {status === s.id && <Check className="w-3 h-3 text-accent" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {pendingStatus && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPendingStatus(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-md p-10 border border-neutral-200 shadow-3xl text-center"
            >
              <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif text-black mb-4">Xác nhận hủy đơn hàng?</h3>
              <p className="text-sm text-neutral-500 font-light leading-relaxed mb-10">
                Hành động này **không thể hoàn tác**. Khi đơn hàng đã bị hủy, bạn sẽ không thể chuyển nó về trạng thái đang xử lý hoặc giao hàng được nữa.
              </p>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => executeStatusUpdate('cancelled')}
                  disabled={loading}
                  className="w-full py-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Đang xử lý...' : 'Xác nhận hủy vĩnh viễn'}
                </button>
                <button 
                  onClick={() => setPendingStatus(null)}
                  disabled={loading}
                  className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest border border-neutral-200 hover:bg-neutral-50 transition-colors disabled:opacity-50"
                >
                  Quay lại
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
