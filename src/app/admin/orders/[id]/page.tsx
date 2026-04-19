import React from 'react';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import { 
  Package, 
  ChevronLeft, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Truck, 
  CheckCircle2, 
  Hash,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';
import { StatusSelector } from '@/components/admin/StatusSelector';

interface AdminOrderDetailProps {
  params: Promise<{ id: string }>;
}

export default async function AdminOrderDetail({ params }: AdminOrderDetailProps) {
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: true,
      trackingUpdates: {
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!order) {
    notFound();
  }

  const items = order.items ? JSON.parse(order.items) : [];
  const shippingAddress = order.shippingAddress ? JSON.parse(order.shippingAddress) : {};

  return (
    <div className="space-y-8 pb-20">
      {/* Header / Breadcrumbs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <Link href="/admin/orders" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-black transition-colors mb-4">
            <ChevronLeft className="w-3 h-3" />
            Quay lại danh sách
          </Link>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <h1 className="text-3xl font-serif">Chi tiết Đơn hàng #{order.id.slice(-8).toUpperCase()}</h1>
            <StatusSelector orderId={order.id} currentStatus={order.status} />
          </div>
          <p 
            className="text-xs text-muted mt-2 uppercase tracking-widest"
            suppressHydrationWarning
          >
            Đặt ngày {new Date(order.createdAt).toLocaleString('vi-VN')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info (Items) */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border border-neutral-100 shadow-sm rounded-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-neutral-50 flex items-center gap-3 bg-neutral-50/50">
              <Package className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold uppercase tracking-widest">Sản phẩm trong đơn</h2>
            </div>
            <div className="p-8 space-y-8">
              {items.map((item: any, index: number) => (
                <div key={index} className="flex gap-6 items-center">
                  <div className="w-20 h-24 bg-neutral-50 border border-neutral-100 flex-shrink-0 relative overflow-hidden">
                    <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-serif text-lg text-black mb-1">{item.name}</h4>
                    <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-widest text-muted font-bold">
                      <span>Size: {item.size}</span>
                      {item.color && <span>Màu: {item.color}</span>}
                      <span>SL: x{item.quantity}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
                    <p className="text-[10px] text-muted italic">{formatPrice(item.price)} / sản phẩm</p>
                  </div>
                </div>
              ))}

              <div className="pt-8 mt-8 border-t border-neutral-50 flex flex-col items-end space-y-3">
                <div className="flex justify-between w-full md:w-64 text-sm">
                  <span className="text-muted">Tổng phụ:</span>
                  <span className="font-medium text-black">{formatPrice(order.totalAmount)}</span>
                </div>
                <div className="flex justify-between w-full md:w-64 text-sm">
                  <span className="text-muted">Phí vận chuyển:</span>
                  <span className="text-green-600 font-medium">Miễn phí</span>
                </div>
                <div className="flex justify-between w-full md:w-64 pt-4 border-t border-neutral-100">
                  <span className="text-xs font-black uppercase tracking-widest">Tổng cộng:</span>
                  <span className="text-xl font-serif text-accent">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking History */}
          <div className="bg-white border border-neutral-100 shadow-sm rounded-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-neutral-50 flex items-center justify-between bg-neutral-50/50">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent" />
                <h2 className="text-sm font-bold uppercase tracking-widest">Lịch sử cập nhật</h2>
              </div>
            </div>
            <div className="p-8">
              {order.trackingUpdates.length === 0 ? (
                <p className="text-sm text-muted italic text-center py-4">Chưa có cập nhật nào cho đơn hàng này.</p>
              ) : (
                <div className="space-y-8 relative before:absolute before:inset-0 before:left-[19px] before:w-px before:bg-neutral-100">
                  {order.trackingUpdates.map((update: any) => (
                    <div key={update.id} className="relative pl-12">
                      <div className="absolute left-0 w-10 h-10 rounded-full bg-white border border-neutral-100 flex items-center justify-center z-10">
                        <Truck className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="text-[11px] font-black uppercase tracking-widest text-black">{update.status}</h4>
                          <span className="text-[10px] text-muted">{new Date(update.createdAt).toLocaleString('vi-VN')}</span>
                        </div>
                        <p className="text-xs text-neutral-500 font-light leading-relaxed">{update.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Info (Customer / Shipping) */}
        <div className="space-y-8">
          {/* Customer Card */}
          <div className="bg-white border border-neutral-100 shadow-sm rounded-sm overflow-hidden">
             <div className="px-8 py-6 border-b border-neutral-50 flex items-center gap-3 bg-neutral-50/50">
              <User className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold uppercase tracking-widest">Khách hàng</h2>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-900 text-white rounded-full flex items-center justify-center font-serif text-lg">
                  {order.user?.name?.charAt(0) || shippingAddress.name?.charAt(0) || 'G'}
                </div>
                <div>
                  <h4 className="text-base font-medium">{order.user?.name || shippingAddress.name || 'Khách vãng lai'}</h4>
                  <p className="text-[10px] text-muted uppercase tracking-[0.2em]">{order.user ? 'Thành viên' : 'Khách mua nhanh'}</p>
                </div>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-neutral-50">
                <div className="flex items-center gap-3 text-sm text-neutral-600">
                  <Mail className="w-4 h-4 text-neutral-300" />
                  <span>{order.user?.email || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-neutral-600">
                  <Phone className="w-4 h-4 text-neutral-300" />
                  <span>{order.customerPhone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Card */}
          <div className="bg-white border border-neutral-100 shadow-sm rounded-sm overflow-hidden">
             <div className="px-8 py-6 border-b border-neutral-50 flex items-center gap-3 bg-neutral-50/50">
              <MapPin className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold uppercase tracking-widest">Địa chỉ giao hàng</h2>
            </div>
            <div className="p-8 space-y-4">
              <div className="bg-neutral-50 p-6 rounded-sm border border-neutral-100 italic space-y-1">
                <p className="text-sm font-medium text-black">{shippingAddress.name}</p>
                <p className="text-sm text-neutral-600 leading-relaxed font-light">{shippingAddress.address}</p>
                <p className="text-sm text-neutral-600 leading-relaxed font-light">{shippingAddress.city}, {shippingAddress.country}</p>
                <p className="text-sm text-neutral-600 leading-relaxed font-light">{shippingAddress.zipCode}</p>
              </div>
            </div>
          </div>

           {/* Payment Card */}
           <div className="bg-white border border-neutral-100 shadow-sm rounded-sm overflow-hidden">
             <div className="px-8 py-6 border-b border-neutral-50 flex items-center gap-3 bg-neutral-50/50">
              <CreditCard className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold uppercase tracking-widest">Thanh toán</h2>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 text-sm">
                <Hash className="w-4 h-4 text-neutral-300" />
                <span className="font-light">Mã giao dịch: </span>
                <span className="font-mono text-[11px] bg-neutral-50 px-2 py-1 italic">#{order.id.split('-')[0].toUpperCase()}</span>
              </div>
              <p className="mt-4 text-xs text-green-600 bg-green-50 p-4 rounded-sm border border-green-100 flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4" />
                Thanh toán đã được xác nhận qua hệ thống.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
