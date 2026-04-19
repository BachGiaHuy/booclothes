'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, User, Menu, X, ChevronDown, Bell, LogOut, ShieldCheck } from 'lucide-react';
import { useCart } from '../../store/useCart';
import { cn } from '../../lib/utils';
import CartDrawer from '../cart/CartDrawer';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';

const Header = () => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDrawerOpen, setDrawerOpen } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const totalItems = useCart((state) => state.getTotalItems());

  useEffect(() => {
    setMounted(true);
  }, []);
  const isHomePage = pathname === '/';
  const isAdminPage = pathname?.startsWith('/admin');

  // Do not render storefront header on admin pages to avoid layout conflicts
  if (isAdminPage) return null;

  useEffect(() => {
    const handleScroll = () => {
      // Use higher threshold for smoother transition
      setIsScrolled(window.scrollY > 100);
    };

    // Check initial scroll position immediately
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]); // Re-run on pathname change to ensure state is fresh

  const navLinks = [
    { name: 'Bộ sưu tập', href: '/san-pham' },
    { name: 'Nam', href: '/category/men' },
    { name: 'Nữ', href: '/category/women' },
    { name: 'Biên tập', href: '/editorial' },
  ];

  // Dynamic colors based on page and scroll state
  const isTransparent = isHomePage && !isScrolled;
  const textColor = isTransparent ? "text-white" : "text-black";
  const bgColor = isTransparent 
    ? "bg-transparent py-8 lg:py-10" 
    : "bg-white/98 backdrop-blur-xl py-4 border-b border-neutral-100 shadow-md";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement Bar - Only show when NOT scrolled for a cleaner sticky feel */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-black text-[#fdfdfd] py-2.5 text-[11px] md:text-[12px] uppercase tracking-[0.4em] text-center font-bold border-b border-white/5 overflow-hidden"
          >
            Miễn phí vận chuyển cho đơn hàng quốc tế trên $300
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn(
        "transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)", 
        bgColor
      )}>
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Nav */}
          <div className="flex-1 flex items-center">
            <button 
              className={cn("lg:hidden p-2 -ml-2 transition-colors", textColor)}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={cn(
                    "text-[13px] font-bold hover:text-accent transition-all uppercase tracking-[0.2em] relative group whitespace-nowrap",
                    textColor
                  )}
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Logo */}
          <div className="flex-shrink-0 text-center px-4">
            <Link href="/" className="group block">
              <span className={cn(
                "font-serif tracking-[0.05em] transition-all duration-700 whitespace-nowrap leading-none",
                isScrolled ? "text-[22px] md:text-[26px] lg:text-[30px]" : "text-[26px] md:text-[34px] lg:text-[40px]",
                textColor
              )}>
                Booclothes | <span className="text-accent italic font-serif">Quần áo</span>
              </span>
              <AnimatePresence mode="wait">
                {!isScrolled && (
                  <motion.span 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 0.6, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={cn(
                      "block text-[10px] md:text-[12px] tracking-[0.5em] uppercase mt-2.5 group-hover:opacity-100 transition-opacity overflow-hidden",
                      isTransparent ? "text-white/60" : "text-muted"
                    )}
                  >
                    Atelier 2026
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex-1 flex items-center justify-end space-x-1 md:space-x-3">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className={cn("p-2 hover:bg-black/5 rounded-full transition-colors flex items-center gap-2", textColor)}
            >
              <Search className="w-5 h-5" />
              <span className="text-[11px] uppercase tracking-widest font-bold hidden xl:inline whitespace-nowrap">Tìm kiếm</span>
            </button>
            
            <Link 
              href={session ? "/profile" : "/login"} 
              className={cn("p-2 hover:bg-black/5 rounded-full transition-colors flex items-center gap-2", textColor)}
            >
              <User className="w-5 h-5" />
              <span className="text-[11px] uppercase tracking-widest font-bold hidden xl:inline whitespace-nowrap">
                {session ? 'Tài khoản' : 'Đăng nhập'}
              </span>
            </Link>

            {session?.user && (session.user as any).role === 'ADMIN' && (
              <Link 
                href="/admin" 
                className={cn(
                  "p-2 hover:bg-black/5 rounded-full transition-colors flex items-center gap-2",
                  textColor
                )}
              >
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] uppercase tracking-widest font-bold hidden xl:inline whitespace-nowrap">Admin</span>
              </Link>
            )}

            <button 
              className={cn("p-2 hover:bg-black/5 rounded-full transition-colors relative flex items-center gap-2", textColor)}
              onClick={() => setDrawerOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[11px] uppercase tracking-widest font-bold hidden xl:inline whitespace-nowrap">Giỏ hàng</span>
              {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-xl z-[100] flex flex-col pt-32 px-6"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-12 right-12 p-4 text-black hover:rotate-90 transition-all duration-300"
            >
              <X className="w-8 h-8 font-light" />
            </button>

            <div className="container mx-auto max-w-4xl text-center">
              <span className="text-accent text-[12px] font-bold uppercase tracking-[0.4em] mb-12 block">Bạn đang tìm gì?</span>
              
              <div className="relative border-b-2 border-neutral-100 focus-within:border-black transition-colors pb-6 mb-12">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Nhập tên sản phẩm hoặc bộ sưu tập..."
                  className="w-full text-4xl md:text-6xl font-serif bg-transparent outline-none placeholder:text-neutral-200 text-center"
                />
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-[12px] uppercase tracking-widest text-muted mb-8">Gợi ý tìm kiếm:</span>
                <div className="flex flex-wrap justify-center gap-6">
                  {['Vải Linen 2026', 'Áo Sơ Mi Lụa', 'Minimalist Look', 'Bộ sưu tập Mới'].map(tag => (
                     <button key={tag} className="text-sm md:text-base uppercase tracking-widest font-medium border-b border-transparent hover:border-black transition-all pb-1">
                       {tag}
                     </button>
                  ))}
                </div>
              </div>

              <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-left opacity-60">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-2">Hỗ trợ</h4>
                  <p className="text-sm font-light leading-relaxed">Gặp vấn đề về kỹ thuật? Liên hệ bộ phận IT studio.</p>
                </div>
                 <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-2">Vận chuyển</h4>
                  <p className="text-sm font-light leading-relaxed">Miễn phí cho đơn hàng từ 1.000.000đ trở lên.</p>
                </div>
                 <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-2">Studio</h4>
                  <p className="text-sm font-light leading-relaxed">Ghé thăm showroom Atelier 2026 tại TP.HCM & HN.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-white lg:hidden flex flex-col"
          >
            <div className="flex justify-between items-center p-8 border-b border-neutral-50 mb-8">
              <span className="text-xl font-serif tracking-widest">MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-12 py-8 space-y-12">
              <nav className="flex flex-col space-y-8">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    className="text-4xl font-serif hover:text-accent transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              
              <div className="h-px bg-neutral-100 w-full" />
              
              <div className="flex flex-col space-y-6">
                <Link href="/theo-doi-don-hang" className="text-sm uppercase tracking-[0.2em] font-bold text-muted" onClick={() => setIsMobileMenuOpen(false)}>Theo dõi đơn hàng</Link>
                <Link href="/tra-cuu-bao-hanh" className="text-sm uppercase tracking-[0.2em] font-bold text-muted" onClick={() => setIsMobileMenuOpen(false)}>Tra cứu bảo hành</Link>
                <Link href="/login" className="text-sm uppercase tracking-[0.2em] font-bold text-muted" onClick={() => setIsMobileMenuOpen(false)}>Tài khoản của tôi</Link>
              </div>
            </div>

            <div className="p-8 border-t border-neutral-50 bg-neutral-50">
              <p className="text-[12px] text-muted text-center uppercase tracking-widest font-medium">
                © 2026 Booclothes | Quần áo. Thiết kế tại Việt Nam.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
