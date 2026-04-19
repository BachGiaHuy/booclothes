import React from 'react';
import { 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  Package, 
  Clock 
} from 'lucide-react';
import { prisma } from '@/lib/db';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

async function getDashboardStats() {
  const [orderCount, userCount, totalRevenue] = await Promise.all([
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.aggregate({
      _sum: { totalAmount: true }
    })
  ]);

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { user: true }
  });

  return {
    orderCount,
    userCount,
    revenue: totalRevenue._sum.totalAmount || 0,
    recentOrders
  };
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const cards = [
    { label: 'Tổng doanh thu', value: formatPrice(stats.revenue), icon: TrendingUp, trend: '+12.5%' },
    { label: 'Tổng đơn hàng', value: stats.orderCount.toString(), icon: ShoppingBag, trend: '+8.2%' },
    { label: 'Khách hàng', value: stats.userCount.toString(), icon: Users, trend: '+4.1%' },
  ];

  return (
    <div className="space-y-12">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-neutral-50 rounded-sm">
                <card.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase tracking-widest">
                {card.trend}
              </span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-1">{card.label}</p>
              <h3 className="text-3xl font-serif">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white border border-neutral-100 shadow-sm rounded-sm">
        <div className="p-8 border-b border-neutral-50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-accent" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Đơn hàng mới nhất</h3>
          </div>
          <Link href="/admin/orders" className="text-[10px] uppercase tracking-widest font-bold text-accent hover:underline">
            Xem tất cả
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Mã đơn hàng</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Khách hàng</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Trạng thái</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Tổng cộng</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted text-right">Ngày đặt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50 text-sm">
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-8 py-6 font-medium">#{order.id.slice(-8).toUpperCase()}</td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-medium text-black">{order.user?.name || 'Khách vãng lai'}</span>
                      <span className="text-[10px] text-muted">{order.user?.email || order.customerPhone}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-accent text-white text-[9px] font-bold uppercase tracking-widest rounded-full">
                      {order.status === 'delivered' ? 'Đã giao' : 
                       order.status === 'shipping' ? 'Đang giao' : 'Đang xử lý'}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-serif">{formatPrice(order.totalAmount)}</td>
                  <td className="px-8 py-6 text-right text-muted tabular-nums">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {stats.recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-muted italic">Chưa có đơn hàng nào.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
