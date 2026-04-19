'use server';

import { prisma } from '@/lib/db';

export async function getOrderTracking(orderId: string) {
  try {
    // Basic validation
    if (!orderId) {
      return { error: 'Vui lòng nhập Mã đơn hàng.' };
    }

    // Clean and normalize input
    const cleanId = orderId.trim().replace(/^#/, '').toLowerCase();

    const order = await prisma.order.findFirst({
      where: {
        OR: [
          { id: { equals: cleanId } },
          { id: { endsWith: cleanId } }
        ]
      },
      include: {
        trackingUpdates: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!order) {
      return { error: 'Không tìm thấy đơn hàng. Vui lòng kiểm tra lại mã.' };
    }

    return { order };
  } catch (error) {
    console.error('Tracking Error:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
