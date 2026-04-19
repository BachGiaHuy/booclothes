'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  LogOut, 
  Package, 
  ChevronLeft,
  Bell
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { signOut } from 'next-auth/react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Tổng quan', href: '/admin' },
  { icon: Package, label: 'Đơn hàng', href: '/admin/orders' },
  { icon: Users, label: 'Khách hàng', href: '/admin/users' },
];

export const AdminClientLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white flex flex-col fixed inset-y-0 z-50">
        <div className="p-8">
          <Link href="/" className="group block">
            <span className="text-xl font-serif tracking-[0.05em] text-white">
              Booclothes | <span className="text-accent italic font-serif">admin</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-8">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-sm text-sm transition-all duration-200",
                  isActive 
                    ? "bg-accent text-white font-bold" 
                    : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span className="uppercase tracking-[0.1em] text-[11px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-neutral-900">
          <button 
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-3 px-4 py-3 rounded-sm text-sm text-neutral-400 hover:text-red-400 transition-colors w-full text-left"
          >
            <LogOut className="w-4 h-4" />
            <span className="uppercase tracking-[0.1em] text-[11px]">Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pl-64">
        {/* Admin Header */}
        <header className="h-20 bg-white border-b border-neutral-100 flex items-center justify-between px-12 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 hover:bg-neutral-50 rounded-full transition-colors">
              <ChevronLeft className="w-5 h-5 text-neutral-400" />
            </Link>
            <Link href="/admin/orders" className="hover:text-accent transition-colors">
              <h2 className="text-sm font-bold uppercase tracking-widest cursor-pointer">
                {menuItems.find(m => m.href === pathname)?.label || 'Bảng điều khiển'}
              </h2>
            </Link>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-neutral-400 hover:text-black transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-bold ring-2 ring-neutral-50">
              AD
            </div>
          </div>
        </header>

        <div className="p-12">
          {children}
        </div>
      </main>
    </div>
  );
};
