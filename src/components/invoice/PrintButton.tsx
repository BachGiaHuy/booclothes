'use client';

import React from 'react';
import { Printer } from 'lucide-react';

const PrintButton = () => {
  return (
    <button 
      onClick={() => window.print()} 
      className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-white px-6 py-3 border border-neutral-100 hover:border-accent hover:text-accent transition-all rounded-sm shadow-sm"
    >
      <Printer className="w-4 h-4" />
      In hóa đơn
    </button>
  );
};

export default PrintButton;
