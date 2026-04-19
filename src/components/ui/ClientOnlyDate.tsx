'use client';

import React, { useState, useEffect } from 'react';

interface ClientOnlyDateProps {
  date: Date | string | number;
  showTime?: boolean;
}

const ClientOnlyDate = ({ date, showTime = true }: ClientOnlyDateProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return a placeholder that matches the approximate structure/size 
    // to minimize layout shifts, or null if preferred.
    return <span className="opacity-0">12/12/2026</span>;
  }

  const dateObj = new Date(date);
  
  if (showTime) {
    return <span>{dateObj.toLocaleString('vi-VN')}</span>;
  }
  
  return <span>{dateObj.toLocaleDateString('vi-VN')}</span>;
};

export default ClientOnlyDate;
