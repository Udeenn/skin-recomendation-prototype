import { Link, useLocation } from 'react-router';
import { cn } from './ui/utils';
import {
  LayoutDashboard,
  ClipboardList,
  History,
  Beaker,
  ShoppingBag,
  MessageSquare,
  User,
  Settings,
  Package,
  GitMerge,
  MessageCircle,
} from 'lucide-react';

interface SidebarProps {
  isAdmin?: boolean;
}

export const Sidebar = ({ isAdmin = false }: SidebarProps) => {
  const location = useLocation();

  const userLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/skin-analysis', icon: ClipboardList, label: 'Skin Analysis' },
    { to: '/history', icon: History, label: 'History' },
    { to: '/compatibility-checker', icon: Beaker, label: 'Compatibility' },
    { to: '/products/all', icon: ShoppingBag, label: 'Products' },
    { to: '/feedback', icon: MessageSquare, label: 'Feedback' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  const adminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/ingredients', icon: Package, label: 'Ingredients' },
    { to: '/admin/compatibility', icon: GitMerge, label: 'Compatibility' },
    { to: '/admin/feedback', icon: MessageCircle, label: 'Feedback' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r bg-white">
      <nav className="space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;

          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-3 transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-foreground hover:bg-accent'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
