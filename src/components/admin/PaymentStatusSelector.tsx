'use client';

import React, { useState } from 'react';
import { updatePaymentStatus } from '@/app/admin/orders/actions';
import { Check, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const paymentStatuses = [
  { id: 'paid', label: 'Đã thanh toán', color: 'bg-emerald-500', bg: 'bg-emerald-50' },
  { id: 'processing', label: 'Đang xử lý / Chờ QR', color: 'bg-amber-500', bg: 'bg-amber-50' },
  { id: 'unpaid', label: 'Chưa thanh toán', color: 'bg-neutral-400', bg: 'bg-neutral-50' }
];

interface PaymentStatusSelectorProps {
  orderId: string;
  currentStatus: string;
}

export const PaymentStatusSelector = ({ orderId, currentStatus }: PaymentStatusSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(currentStatus);

  const handleUpdate = async (newStatus: string) => {
    if (newStatus === status) return;
    
    setLoading(true);
    const result = await updatePaymentStatus(orderId, newStatus);
    
    if (result.success) {
      setStatus(newStatus);
      setIsOpen(false);
    } else {
      alert(result.error);
    }
    setLoading(false);
  };

  const currentStatusObj = paymentStatuses.find(s => s.id === status) || paymentStatuses[2];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-sm border transition-all text-[10px] font-black uppercase tracking-widest",
          currentStatusObj.bg,
          isOpen ? "border-neutral-300" : "border-transparent hover:border-neutral-200"
        )}
      >
        <span className={cn("w-1.5 h-1.5 rounded-full", currentStatusObj.color)} />
        <span className="flex-1 text-left whitespace-nowrap">
          {currentStatusObj.label}
        </span>
        {loading ? (
          <Loader2 className="w-3 h-3 animate-spin text-neutral-300" />
        ) : (
          <ChevronDown className="w-3 h-3 text-neutral-300 transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white border border-neutral-100 shadow-xl z-50 py-1 min-w-[160px] animate-in fade-in slide-in-from-top-1">
            {paymentStatuses.map((s) => (
              <button
                key={s.id}
                onClick={() => handleUpdate(s.id)}
                className="w-full px-4 py-2.5 flex items-center gap-2 hover:bg-neutral-50 transition-colors text-left"
              >
                <span className={cn("w-1.5 h-1.5 rounded-full", s.color)} />
                <span className="flex-1 text-[10px] font-bold uppercase tracking-widest">{s.label}</span>
                {status === s.id && <Check className="w-3 h-3 text-accent" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
