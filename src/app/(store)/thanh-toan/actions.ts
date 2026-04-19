'use server';

import { prisma } from '@/lib/db';
import { CartItem } from '@/store/useCart';

export async function createOrder(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: any;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: string;
}) {
  try {
    if (!data.items || data.items.length === 0) {
      return { error: 'Your cart is empty.' };
    }

    const initialPaymentStatus = data.paymentMethod === 'vietqr' ? 'processing' : 'pending';

    // Create the order in Prisma
    const order = await (prisma.order as any).create({
      data: {
        totalAmount: data.totalAmount,
        customerPhone: data.customerPhone,
        status: 'pending',
        paymentMethod: data.paymentMethod,
        paymentStatus: initialPaymentStatus,
        shippingAddress: JSON.stringify(data.shippingAddress),
        items: JSON.stringify(data.items), // Persist product details
        // Connect or create user based on email (simplified)
        user: {
          connectOrCreate: {
            where: { email: data.customerEmail },
            create: {
              name: data.customerName,
              email: data.customerEmail,
              phone: data.customerPhone,
            }
          }
        },
        trackingUpdates: {
          create: {
            status: 'pending',
            description: `Đơn hàng đã được đặt thành công chọn (${data.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 'VietQR'}). Đang chờ xử lý.`,
          }
        }
      }
    });

    return { orderId: order.id };
  } catch (error: any) {
    console.error('Order Creation Error:', error);
    return { error: `Lỗi hệ thống: ${error.message || 'Không thể tạo đơn hàng'}` };
  }
}
