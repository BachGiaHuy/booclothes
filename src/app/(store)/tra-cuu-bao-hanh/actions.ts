'use server';

import { prisma } from '@/lib/db';

export async function checkWarranty(lookupValue: string, phone: string) {
  try {
    if (!lookupValue || !phone) {
      return { error: 'Vui lòng cung cấp Số Serial/Mã đơn hàng và Số điện thoại.' };
    }

    // Normalize phone (remove spaces, dots, dashes)
    const cleanPhone = phone.replace(/[\s\.\-]/g, '');
    
    // Normalize lookup value (remove # and lowercase for partial UUID matching)
    const cleanLookup = lookupValue.trim().replace(/^#/, '').toLowerCase();

    // Find by Serial Number first, then by Order ID (Full or Short)
    let warranty = await prisma.warranty.findFirst({
      where: {
        AND: [
          {
            OR: [
              { serialNumber: lookupValue },
              { serialNumber: lookupValue.toLowerCase() },
              { serialNumber: lookupValue.toUpperCase() },
              { orderId: cleanLookup },
              { orderId: { endsWith: cleanLookup } },
              { orderId: cleanLookup.toUpperCase() },
              { orderId: { endsWith: cleanLookup.toUpperCase() } },
              { order: { id: cleanLookup } },
              { order: { id: { endsWith: cleanLookup } } },
              { order: { id: cleanLookup.toUpperCase() } },
              { order: { id: { endsWith: cleanLookup.toUpperCase() } } }
            ]
          },
          {
            order: {
              OR: [
                { customerPhone: phone },
                { customerPhone: cleanPhone },
                { customerPhone: { contains: cleanPhone } },
                { customerPhone: { contains: cleanPhone.split('').join(' ') } } // Handle space between each digit
              ]
            }
          }
        ]
      },
      include: {
        product: true,
        order: true
      }
    });

    // --- SMART FALLBACK ---
    // If no warranty record found, check if the Order itself exists
    if (!warranty) {
      const order = await prisma.order.findFirst({
        where: {
          AND: [
            {
              OR: [
                { id: cleanLookup },
                { id: { endsWith: cleanLookup } },
                { id: cleanLookup.toUpperCase() },
                { id: { endsWith: cleanLookup.toUpperCase() } }
              ]
            },
            {
              OR: [
                { customerPhone: phone },
                { customerPhone: cleanPhone },
                { customerPhone: { contains: cleanPhone } },
                { customerPhone: { contains: cleanPhone.split('').join(' ') } }
              ]
            }
          ]
        }
      });

      if (order) {
        // Create a virtual warranty object from the order
        const items = order.items ? JSON.parse(order.items) : [];
        const firstItem = items[0] || { name: 'Sản phẩm Booclothes' };
        
        // Virtual Warranty data
        warranty = {
          id: `virtual-${order.id}`,
          serialNumber: `BC-${order.id.slice(-6).toUpperCase()}`,
          startDate: order.createdAt,
          endDate: new Date(new Date(order.createdAt).setFullYear(new Date(order.createdAt).getFullYear() + 1)),
          status: 'active',
          product: { name: firstItem.name },
          order: { id: order.id }
        } as any;
      }
    }

    if (!warranty) {
      return { error: 'Không tìm thấy hồ sơ bảo hành hoặc số điện thoại không trùng khớp.' };
    }

    return { warranty };
  } catch (error) {
    console.error('Warranty Error:', error);
    return { error: 'Đã có lỗi xảy ra. Vui lòng thử lại sau.' };
  }
}
