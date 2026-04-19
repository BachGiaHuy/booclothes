'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

const statusDescriptions: Record<string, string> = {
  pending: 'Đơn hàng đang được hệ thống tiếp nhận và kiểm tra.',
  processing: 'Booclothes Atelier đang chuẩn bị và đóng gói sản phẩm của bạn.',
  shipping: 'Đơn hàng đã được bàn giao cho đơn vị vận chuyển đối tác.',
  delivered: 'Kiện hàng đã được giao đến địa chỉ thành công.',
  cancelled: 'Đơn hàng đã bị hủy bỏ theo yêu cầu hoặc do sự cố thanh toán.'
};

const statusLabels: Record<string, string> = {
  pending: 'Đang xử lý',
  processing: 'Đang chuẩn bị',
  shipping: 'Đang vận chuyển',
  delivered: 'Đã giao hàng',
  cancelled: 'Đã hủy'
};

export async function updateOrderStatus(orderId: string, newStatus: string) {
  try {
    const description = statusDescriptions[newStatus] || 'Trạng thái đơn hàng đã được cập nhật.';
    const statusLabel = statusLabels[newStatus] || newStatus.toUpperCase();

    // Update order status and add tracking record in a transaction
    await prisma.$transaction([
      prisma.order.update({
        where: { id: orderId },
        data: { status: newStatus }
      }),
      prisma.orderTracking.create({
        data: {
          orderId: orderId,
          status: statusLabel,
          description: description
        }
      })
    ]);

    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath('/admin/orders');
    revalidatePath('/theo-doi-don-hang');
    
    return { success: true };
  } catch (error) {
    console.error('Update Order Status Error:', error);
    return { error: 'Không thể cập nhật trạng thái đơn hàng.' };
  }
}

export async function updatePaymentStatus(orderId: string, newStatus: string) {
  try {
    await prisma.order.update({
      where: { id: orderId },
      data: { paymentStatus: newStatus } as any
    });

    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath('/admin/orders');
    
    return { success: true };
  } catch (error) {
    console.error('Update Payment Status Error:', error);
    return { error: 'Không thể cập nhật trạng thái thanh toán.' };
  }
}
