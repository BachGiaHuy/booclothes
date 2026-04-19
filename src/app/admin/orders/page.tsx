import React from 'react';
import { prisma } from '@/lib/db';
import { formatPrice, cn } from '@/lib/utils';
import { 
  Package, 
  ExternalLink, 
  Eye, 
  CreditCard, 
  TrendingUp, 
  Clock, 
  Wallet,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { StatusSelector } from '@/components/admin/StatusSelector';
import ClientOnlyDate from '@/components/ui/ClientOnlyDate';
import { PaymentStatusSelector } from '@/components/admin/PaymentStatusSelector';

async function getOrdersData() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: true,
      _count: {
        select: { trackingUpdates: true }
      }
    }
  });

  const totalRevenue = orders.reduce((sum, order: any) => sum + order.totalAmount, 0);
  const pendingOrders = orders.filter((o: any) => o.status === 'pending').length;
  const unpaidVietQR = orders.filter((o: any) => o.paymentMethod === 'vietqr' && o.paymentStatus === 'processing').length;

  return { orders, totalRevenue, pendingOrders, unpaidVietQR };
}

export default async function AdminOrders() {
  const { orders, totalRevenue, pendingOrders, unpaidVietQR } = await getOrdersData();

  return (
    <div className="space-y-12 pb-24">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-neutral-100 pb-10">
        <div>
          <h1 className="text-5xl font-serif text-black tracking-tight">Đơn hàng</h1>
          <p className="text-[11px] text-muted mt-3 uppercase tracking-[0.3em] font-black">Booclothes Atelier / System Management 2026</p>
        </div>
      </div>

      {/* Summary Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-neutral-50 rounded-full">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-black text-muted-foreground">Tổng doanh thu</p>
              <p className="text-2xl font-serif mt-1.5 italic font-medium">{formatPrice(totalRevenue)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-neutral-50 rounded-full">
              <Package className="w-6 h-6 text-black" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-black text-muted-foreground">Tổng đơn hàng</p>
              <p className="text-2xl font-serif mt-1.5 italic font-medium">{orders.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm border-l-8 border-l-black">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-neutral-50 rounded-full">
              <Clock className="w-6 h-6 text-black" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-black text-muted-foreground">Đang xử lý</p>
              <p className="text-2xl font-serif mt-1.5 italic font-medium">{pendingOrders}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 border border-neutral-100 shadow-sm rounded-sm border-l-8 border-l-accent text-accent">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-amber-50 rounded-full">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-black text-accent opacity-70">Chờ thanh toán (QR)</p>
              <p className="text-2xl font-serif mt-1.5 italic font-medium">{unpaidVietQR}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white border border-neutral-100 shadow-md rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black">Thông tin đơn</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black">Khách hàng</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black">Thanh toán</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black">Sản phẩm</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black">Trình trạng</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-[0.2em] font-black text-black text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50 text-sm">
              {orders.map((order: any) => (
                <tr key={order.id} className="hover:bg-neutral-50/50 transition-colors" suppressHydrationWarning>
                  {/* Order Info */}
                  <td className="px-6 py-6 align-top">
                    <div className="flex flex-col">
                      <span className="font-serif text-xl tracking-widest text-black font-medium">#{order.id.slice(-8).toUpperCase()}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2.5 flex items-center gap-2 font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        <ClientOnlyDate date={order.createdAt} />
                      </span>
                    </div>
                  </td>

                  {/* Customer Info */}
                  <td className="px-6 py-6 align-top">
                    <div className="flex flex-col">
                      <span className="font-black text-black uppercase tracking-[0.1em] text-[12px]">{order.user?.name || 'Guest User'}</span>
                      <span className="text-[12px] text-muted-foreground mt-1 font-medium italic">{order.user?.email || order.customerPhone}</span>
                      <span className="text-[11px] text-black font-black mt-3 bg-neutral-100 px-3 py-1.5 inline-block w-fit rounded-sm tracking-widest">
                         {order.customerPhone}
                      </span>
                    </div>
                  </td>

                  {/* Payment Info */}
                  <td className="px-6 py-6 align-top min-w-[170px]">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2.5">
                         <div className={cn(
                           "p-2 rounded-full",
                           order.paymentMethod === 'vietqr' ? "bg-accent/10 text-accent" : "bg-neutral-100 text-neutral-500"
                         )}>
                           <CreditCard className="w-4 h-4" />
                         </div>
                         <span className="text-[11px] font-black uppercase tracking-[0.2em]">
                           {order.paymentMethod === 'vietqr' ? 'VietQR' : 'COD'}
                         </span>
                      </div>
                      
                      <PaymentStatusSelector orderId={order.id} currentStatus={order.paymentStatus} />
                    </div>
                  </td>

                  {/* Products Summary */}
                  <td className="px-6 py-6 align-top">
                    <div className="max-w-[280px] space-y-3">
                      {order.items ? (
                        JSON.parse(order.items).map((item: any, idx: number) => (
                          <div key={idx} className="flex flex-col border-l-2 border-neutral-200 pl-4 py-1">
                            <span className="text-[12px] text-black font-black uppercase tracking-tight line-clamp-1">{item.name}</span>
                            <div className="flex items-center gap-3 text-[11px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">
                               <span>Size: {item.size}</span>
                               <span className="w-1 h-1 rounded-full bg-neutral-300" />
                               <span>Số lượng: {item.quantity}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <span className="text-[11px] text-muted italic italic font-light">Không có dữ liệu phẩm</span>
                      )}
                      <div className="pt-4 mt-4 border-t border-neutral-100 flex justify-between items-center">
                        <span className="text-[11px] uppercase tracking-[0.2em] font-black text-neutral-400">Tổng cộng:</span>
                        <span className="text-accent font-serif text-2xl italic font-medium">{formatPrice(order.totalAmount)}</span>
                      </div>
                    </div>
                  </td>

                  {/* Order Status */}
                  <td className="px-6 py-6 align-top">
                    <div className="flex flex-col gap-3">
                      <StatusSelector orderId={order.id} currentStatus={order.status} isCompact={true} />
                      <div className="flex items-center gap-2.5 mt-1.5 opacity-60">
                        <div className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </div>
                        <span className="text-[10px] text-black font-black uppercase tracking-widest whitespace-nowrap">
                          {order._count.trackingUpdates} Cập nhật
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-6 align-top text-right">
                    <div className="flex justify-end gap-3.5">
                       <Link 
                        href={`/admin/orders/${order.id}`}
                        className="p-3.5 bg-neutral-50 hover:bg-black hover:text-white rounded-sm text-neutral-500 transition-all duration-300 group shadow-sm border border-neutral-100"
                        title="Xem chi tiết"
                       >
                         <Eye className="w-4 h-4 group-hover:scale-125 transition-transform" />
                       </Link>
                       <Link 
                        href={`/theo-doi-don-hang?orderId=${order.id}`}
                        target="_blank"
                        className="p-3.5 bg-neutral-50 hover:bg-accent hover:text-white rounded-sm text-neutral-500 transition-all duration-300 group shadow-sm border border-neutral-100"
                        title="Link theo chân"
                       >
                         <ExternalLink className="w-4 h-4 group-hover:scale-125 transition-transform" />
                       </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {orders.length === 0 && (
            <div className="py-24 text-center">
               <Package className="w-16 h-16 text-neutral-100 mx-auto mb-6" />
               <p className="text-muted text-lg font-serif italic">Chưa có đơn hàng nào trong hệ thống.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
