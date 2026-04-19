import React from 'react';
import { prisma } from '@/lib/db';
import { notFound, redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { formatPrice } from '@/lib/utils';
import { CheckCircle2, Package, FileText, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import PrintButton from '@/components/invoice/PrintButton';

export default async function InvoicePage(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await props.params;
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: true,
      trackingUpdates: {
        orderBy: { createdAt: 'desc' }
      }
    }
  }) as any;

  if (!order) {
    notFound();
  }

  // Security check: Only the owner or an admin can view the invoice
  const isOwner = session.user?.email === order.user?.email;
  const isAdmin = (session.user as any)?.role === 'ADMIN';

  if (!isOwner && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary px-6">
        <div className="max-w-md w-full bg-white p-12 text-center border border-neutral-100 shadow-sm rounded-sm">
          <FileText className="w-12 h-12 text-red-100 mx-auto mb-6" />
          <h1 className="text-2xl font-serif mb-4 text-neutral-900">Truy cập bị từ chối</h1>
          <p className="text-muted font-light mb-8">Bạn không có quyền xem hóa đơn này.</p>
          <Link href="/" className="premium-button inline-flex px-8 py-3 text-[10px] tracking-widest uppercase">
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const items = order.items ? JSON.parse(order.items) : [];
  const shippingAddress = order.shippingAddress ? JSON.parse(order.shippingAddress) : {};

  return (
    <div className="min-h-screen bg-[#fcfcfc] pt-40 pb-32 px-6">
      <div className="container mx-auto max-w-3xl">
        {/* Navigation / Actions */}
        <div className="flex justify-between items-center mb-8 no-print">
          <Link href="/profile" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400 hover:text-black transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Lịch sử mua hàng
          </Link>
          <div className="flex gap-4">
            <PrintButton />
          </div>
        </div>

        {/* Invoice Card */}
        <div className="bg-white p-12 md:p-16 border border-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] rounded-sm relative overflow-hidden print:p-0 print:border-none print:shadow-none">
          {/* Decorative Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none rotate-12">
            <h1 className="text-[120px] font-serif uppercase tracking-tighter">Booclothes</h1>
          </div>

          {/* Header Section */}
          <div className="relative flex flex-col md:flex-row justify-between items-start gap-12 mb-16 pb-12 border-b border-neutral-900/10">
            <div className="flex-1">
              <div className="mb-8">
                <h1 className="text-4xl font-serif tracking-tighter mb-1 uppercase text-black">Booclothes</h1>
                <p className="text-[9px] uppercase tracking-[0.5em] text-accent font-black">Atelier 2026 · Digital Receipt</p>
              </div>
              
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 max-w-xs">
                <span className="text-[11px] uppercase tracking-widest font-bold text-neutral-400">Số hóa đơn</span>
                <span className="text-xs font-mono text-black font-medium text-right">#{order.id.slice(-8).toUpperCase()}</span>
                
                <span className="text-[11px] uppercase tracking-widest font-bold text-neutral-400">Ngày đặt hàng</span>
                <span className="text-xs text-black font-medium text-right">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</span>
                
                <span className="text-[11px] uppercase tracking-widest font-bold text-neutral-400">Trạng thái</span>
                <span className="text-xs text-accent font-bold italic uppercase text-right">
                  {order.status === 'delivered' ? 'Đã giao' : 
                   order.status === 'shipping' ? 'Đang giao' : 'Đang xử lý'}
                </span>

                <span className="text-[11px] uppercase tracking-widest font-bold text-neutral-400">Thanh toán</span>
                <span className="text-xs text-black font-bold uppercase text-right">
                  {order.paymentMethod === 'vietqr' ? 'VietQR' : 'COD'}
                </span>
              </div>
            </div>
            
            <div className="md:text-right">
              <h3 className="text-[11px] uppercase tracking-widest font-bold text-neutral-300 mb-4">Gửi đến khách hàng</h3>
              <p className="text-lg font-serif text-black mb-2">{shippingAddress.name || order.user?.name}</p>
              <div className="text-xs text-neutral-500 leading-relaxed font-light">
                <p>{shippingAddress.address}</p>
                <p>{shippingAddress.city}, {shippingAddress.country}</p>
                <p className="mt-3 text-black font-bold tracking-widest text-sm">{order.customerPhone}</p>
              </div>
            </div>
          </div>

          {/* Confirmation Box */}
          <div className="mb-12 bg-neutral-50/50 p-8 flex items-center justify-between border-l-2 border-accent no-print">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <p className="text-[11px] uppercase tracking-widest font-bold text-black flex items-center gap-2">
                Hóa đơn đã được xác nhận thanh toán
              </p>
            </div>
            <p className="text-xs text-muted italic font-light">Cảm ơn bạn đã tin tưởng Booclothes Atelier.</p>
          </div>

          {/* Table */}
          <div className="relative mb-16">
            <div className="grid grid-cols-12 gap-4 pb-4 border-b border-neutral-900 mb-6 bg-white sticky top-0">
              <div className="col-span-1 border-r border-neutral-100 pr-2">
                <span className="text-[10px] uppercase tracking-widest font-black text-muted">No.</span>
              </div>
              <div className="col-span-6 md:col-span-7">
                <span className="text-xs uppercase tracking-[0.2em] font-black text-black">Sản phẩm phẩm bản Atelier</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="text-xs uppercase tracking-[0.2em] font-black text-black">SL</span>
              </div>
              <div className="col-span-4 md:col-span-3 text-right">
                <span className="text-xs uppercase tracking-[0.2em] font-black text-black">Tổng cộng</span>
              </div>
            </div>

            <div className="divide-y divide-neutral-50">
              {items.map((item: any, index: number) => (
                <div key={index} className="grid grid-cols-12 gap-4 items-center py-8 group">
                  <div className="col-span-1 text-xs text-neutral-300 font-mono">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                  <div className="col-span-6 md:col-span-7">
                    <h4 className="text-base font-serif text-black mb-1">{item.name}</h4>
                    <p className="text-[11px] uppercase tracking-widest text-muted">
                      Size: {item.size} {item.color ? `· Màu: ${item.color}` : ''}
                    </p>
                  </div>
                  <div className="col-span-1 text-center">
                    <span className="text-base font-light text-neutral-600 italic">x{item.quantity}</span>
                  </div>
                  <div className="col-span-4 md:col-span-3 text-right">
                    <span className="text-base font-medium text-black tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-neutral-100 pt-16">
            {/* Signature / Seal Area */}
            <div className="flex flex-col justify-between pb-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 border-2 border-accent/20 rounded-full flex items-center justify-center p-1">
                  <div className="w-full h-full border border-accent/40 rounded-full border-dashed flex items-center justify-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent rotate-12 -translate-y-px text-center leading-none">Verified<br/>Authentic</span>
                  </div>
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 mb-1">Xác nhận bởi</p>
                   <p className="text-base font-serif text-black italic">Booclothes Atelier</p>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-neutral-50 max-w-[200px]">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-300 mb-1">Chữ ký đại diện</p>
                <div className="h-8 w-40 bg-[url('https://signature.freebiestore.com/wp-content/uploads/2020/07/signature-5.png')] bg-contain bg-no-repeat opacity-[0.2]" />
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-5">
              <div className="flex justify-between items-center py-1">
                <span className="text-[11px] uppercase tracking-widest text-muted font-medium">Tổng phụ</span>
                <span className="text-sm font-light tabular-nums text-neutral-900">{formatPrice(order.totalAmount)}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-[11px] uppercase tracking-widest text-muted font-medium">Vận chuyển quốc tế</span>
                <span className="text-sm font-bold text-green-600 tracking-widest uppercase">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center pt-8 mt-6 border-t-2 border-black">
                <div>
                  <span className="block text-sm uppercase tracking-[0.3em] font-black text-black">Tổng cộng</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted italic">Đã bao gồm thuế GTGT</span>
                </div>
                <span className="text-3xl font-serif text-accent tabular-nums">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="mt-24 pt-12 border-t border-neutral-200/50 text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8">
              <FileText className="w-5 h-5 text-neutral-200" />
            </div>
            <p className="text-xs text-neutral-400 font-light max-w-md mx-auto leading-relaxed">
              Cảm ơn quý khách đã mua sắm tại Booclothes. Mọi khiếu nại về hóa đơn và sản phẩm vui lòng phản hồi trong vòng 07 ngày kể từ ngày nhận được hàng.
            </p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="mt-12 text-center no-print">
          <div className="inline-flex items-center gap-6 px-8 py-3 bg-neutral-900 text-white rounded-full">
            <Link href="/san-pham" className="text-[10px] tracking-[0.2em] font-bold uppercase hover:text-accent transition-colors">
              Ghé thăm cửa hàng
            </Link>
            <div className="w-px h-3 bg-white/20" />
            <Link href="/" className="text-[10px] tracking-[0.2em] font-bold uppercase hover:text-accent transition-colors">
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; padding: 0 !important; }
          .pt-40 { padding-top: 0 !important; }
        }
      `}} />
    </div>
  );
}
