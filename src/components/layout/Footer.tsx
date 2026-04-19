import React from 'react';
import Link from 'next/link';
import { Share2, MessageCircle, Globe, Mail, Phone, MapPin } from 'lucide-react';

// Custom SVGs for missing Lucide icons to ensure premium feel and zero errors
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-white text-neutral-900 pt-24 pb-12 border-t border-neutral-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link href="/" className="text-3xl font-serif tracking-[0.1em] block font-semibold">
              BOO<span className="text-accent italic">CLOTHES</span>
            </Link>
            <p className="text-neutral-500 text-[17px] font-normal leading-relaxed max-w-xs">
              Định nghĩa sự sang trọng hiện đại thông qua những thiết kế vượt thời gian và quy trình sản xuất bền vững. Đồng hành cùng chúng tôi trên hành trình thời trang tử tế.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors">
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.3em] mb-8 text-neutral-950">Mua sắm</h4>
            <ul className="space-y-4">
              {[
                { name: 'Bộ sưu tập Atelier', href: '/san-pham' },
                { name: 'Thời trang Nam', href: '/category/men' },
                { name: 'Thời trang Nữ', href: '/category/women' },
                { name: 'Phụ kiện cao cấp', href: '/category/accessories' },
                { name: 'Ưu đãi đặc biệt', href: '/category/sale' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[16px] text-neutral-600 hover:text-accent transition-colors font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.3em] mb-8 text-neutral-950">Hỗ trợ khách hàng</h4>
            <ul className="space-y-4">
              {[
                { name: 'Theo dõi đơn hàng', href: '/theo-doi-don-hang' },
                { name: 'Tra cứu bảo hành', href: '/tra-cuu-bao-hanh' },
                { name: 'Thông tin giao nhận', href: '/thong-tin-giao-nhan' },
                { name: 'Đổi trả & Hoàn tiền', href: '/doi-tra-hoan-tien' },
                { name: 'Điều khoản & Chính sách', href: '/dieu-khoan-chinh-sach' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[16px] text-neutral-600 hover:text-accent transition-colors font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.3em] mb-8 text-neutral-950">Đăng ký bản tin</h4>
            <p className="text-[16px] text-neutral-500 mb-8 font-normal leading-relaxed">
              Nhận thông tin về các bộ sưu tập mới nhất và ưu đãi độc quyền dành riêng cho bạn.
            </p>
            <form className="space-y-4">
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Địa chỉ Email của bạn"
                  className="w-full bg-transparent border-b border-neutral-200 px-0 py-4 text-base focus:border-black outline-none transition-all placeholder:text-neutral-400 font-normal"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-900 p-2 group-hover:translate-x-1 transition-transform">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
            <p className="text-[12px] text-neutral-400 uppercase tracking-widest font-medium">
              © 2026 Booclothes | Quần áo. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-8">
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest hover:text-accent cursor-pointer transition-colors flex items-center gap-2 font-medium">
                <InstagramIcon className="w-3.5 h-3.5" /> Instagram
              </span>
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest hover:text-accent cursor-pointer transition-colors flex items-center gap-2 font-medium">
                <FacebookIcon className="w-3.5 h-3.5" /> Facebook
              </span>
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest hover:text-accent cursor-pointer transition-colors font-medium">TikTok</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[11px] text-neutral-300 uppercase tracking-widest font-medium">Design in Vietnam</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
