import React from 'react';
import { prisma } from '@/lib/db';
import { Users, MoreVertical, Mail, Calendar, Shield } from 'lucide-react';

async function getUsers() {
  return await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { orders: true }
      }
    }
  });
}

export default async function AdminUsers() {
  const users = await getUsers();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-serif">Customer Directory</h1>
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-muted">
          <span>Registered: {users.length}</span>
        </div>
      </div>

      <div className="bg-white border border-neutral-100 shadow-sm rounded-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">User Profile</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Contact</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Activity</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted">Member Since</th>
                <th className="px-8 py-4 text-[10px] uppercase tracking-widest font-bold text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50 text-sm">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-black ring-2 ring-neutral-50">
                        {user.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'GU'}
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-black">{user.name || 'Anonymous'}</span>
                          {user.role === 'ADMIN' && (
                            <Shield className="w-3 h-3 text-accent" />
                          )}
                        </div>
                        <span className="text-[10px] text-muted uppercase tracking-widest mt-1">
                          Role: {user.role}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Mail className="w-3 h-3" />
                        <span className="text-xs">{user.email}</span>
                      </div>
                      <span className="text-[10px] text-muted">{user.phone || 'No phone recorded'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-black">{user._count.orders}</span>
                      <span className="text-[10px] text-muted uppercase tracking-widest">Orders placed</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 tabular-nums text-muted">
                    <div className="flex items-center gap-2">
                       <Calendar className="w-3 h-3" />
                       <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-neutral-100 rounded-full text-neutral-400 hover:text-black transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
