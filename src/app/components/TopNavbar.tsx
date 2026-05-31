import { Bell, Search, ChevronDown } from 'lucide-react';

interface TopNavbarProps {
  userName: string;
}

export function TopNavbar({ userName }: TopNavbarProps) {
  return (
    <nav className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search problems, topics..."
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </button>

        {/* User Menu */}
        <button className="flex items-center gap-3 px-3 py-2 hover:bg-secondary rounded-lg transition-colors">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
            <span className="text-sm font-medium text-accent">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="text-left hidden md:block">
            <div className="text-sm font-medium">{userName}</div>
            <div className="text-xs text-muted-foreground">Intermediate</div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground hidden md:block" />
        </button>
      </div>
    </nav>
  );
}
