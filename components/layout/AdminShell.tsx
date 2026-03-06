'use client';

import { useSidebarStore } from '@/store/sidebar.store';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface AdminShellProps {
  children: React.ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  const { isCollapsed } = useSidebarStore();

  return (
    <motion.main
      animate={{ marginLeft: isCollapsed ? 60 : 240 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="min-h-screen pt-14"
    >
      <div className="p-6">
        {children}
      </div>
    </motion.main>
  );
}
