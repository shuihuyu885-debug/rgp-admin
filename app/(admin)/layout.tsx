import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { AdminShell } from '@/components/layout/AdminShell';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[rgb(var(--bg))] min-h-screen">
      <Sidebar />
      <TopBar />
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
