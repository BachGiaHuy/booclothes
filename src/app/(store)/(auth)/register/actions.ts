'use server';

import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function registerUser(data: any) {
  try {
    const { name, email, password, phone } = data;

    if (!email || !password || !name) {
      return { error: 'Please fill in all required fields.' };
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return { error: 'Email already exists.' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        role: 'customer'
      }
    });

    return { success: true };
  } catch (error) {
    console.error('Registration Error:', error);
    return { error: 'Something went wrong during registration.' };
  }
}
