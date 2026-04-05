import { motion } from 'framer-motion';
import { LayoutDashboard, ReceiptText, PieChart, Settings, Wallet } from 'lucide-react';
import { cn } from '@/utils/classes';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ currentTab, setCurrentTab }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-md hidden md:flex flex-col h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-2 text-primary">
          <Wallet className="h-6 w-6" />
          <span className="text-lg font-bold tracking-tight text-foreground">NeoFi</span>
        </div>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={cn(
                "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                isActive ? "text-primary" : "text-muted hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="h-5 w-5 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="rounded-lg bg-gradient-to-br from-primary-500/10 to-indigo-500/10 p-4 border border-primary/20">
          <p className="text-sm font-semibold text-foreground">Pro Plan Active</p>
          <p className="text-xs text-muted mt-1">You're on the premium tier.</p>
        </div>
      </div>
    </aside>
  );
}
