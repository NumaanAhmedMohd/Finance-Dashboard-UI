import { Moon, Sun, Bell, User } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Button } from '../ui/Button';

export function TopNav() {
  const { isDarkMode, toggleDarkMode, role, setRole } = useStore();

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4 hidden sm:flex">
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
      </div>
      
      {/* Mobile Title Placeholder */}
      <div className="sm:hidden font-bold text-lg">NeoFi</div>

      <div className="flex items-center gap-4">
        {/* Role Switcher */}
        <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
          <button
            onClick={() => setRole('Admin')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              role === 'Admin' ? 'bg-white dark:bg-zinc-700 shadow-sm text-foreground' : 'text-muted hover:text-foreground'
            }`}
          >
            Admin
          </button>
          <button
            onClick={() => setRole('Viewer')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              role === 'Viewer' ? 'bg-white dark:bg-zinc-700 shadow-sm text-foreground' : 'text-muted hover:text-foreground'
            }`}
          >
            Viewer
          </button>
        </div>

        <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
          {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold border border-primary/30 cursor-pointer">
          <User className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
