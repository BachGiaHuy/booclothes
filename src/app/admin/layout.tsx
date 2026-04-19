import { Metadata } from 'next';
import { AdminClientLayout } from './AdminClientLayout';

export const metadata: Metadata = {
  title: "Booclothes | admin",
  description: "Bảng quản trị Atelier Booclothes.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminClientLayout>{children}</AdminClientLayout>;
}
