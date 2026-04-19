'use server';

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function getUserProfileData() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return { error: 'Not authenticated' };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: (session.user as any).id },
      include: {
        orders: {
          orderBy: { createdAt: 'desc' },
          include: {
            trackingUpdates: {
              orderBy: { createdAt: 'desc' },
              take: 1
            }
          }
        }
      }
    });

    if (!user) {
      return { error: 'User not found' };
    }

    // Remove password from returned data
    const { password, ...userWithoutPassword } = user;
    
    return { user: userWithoutPassword };
  } catch (error) {
    console.error('Fetch profile error:', error);
    return { error: 'Failed to fetch profile data' };
  }
}

export async function updatePassword(formData: any) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return { error: 'Not authenticated' };
  }

  const { currentPassword, newPassword } = formData;

  try {
    const user = await prisma.user.findUnique({
      where: { id: (session.user as any).id }
    });

    if (!user || !user.password) {
      return { error: 'User not found' };
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    
    if (!isPasswordValid) {
      return { error: 'Current password is incorrect' };
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });

    revalidatePath('/profile');
    return { success: true };
  } catch (error) {
    console.error('Update password error:', error);
    return { error: 'Failed to update password' };
  }
}
