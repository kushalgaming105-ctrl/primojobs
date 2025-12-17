import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Briefcase, FolderKanban, BarChart3, LogOut } from 'lucide-react';
import { authManager } from '@/lib/auth';

interface AdminLayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/admin', label: 'Jobs', icon: Briefcase },
  { path: '/admin/fields', label: 'Fields', icon: FolderKanban },
  { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
];

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    authManager.logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Mobile Navigation - Horizontal */}
        <div className="lg:hidden mb-6">
          <div className="backdrop-blur-md bg-white/10 rounded-xl border border-white/20 p-4 shadow-2xl animate-slide-down">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white mb-1">Admin Panel</h2>
                <p className="text-sm text-blue-100/80">Manage your job board</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
            <nav className="flex flex-wrap gap-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 text-sm animate-fade-in-up',
                      isActive
                        ? 'bg-white/20 backdrop-blur-sm text-white shadow-lg border border-white/30'
                        : 'text-blue-100/80 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-white/20'
                    )}
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <Icon className={cn("h-4 w-4 transition-all duration-300", isActive ? "animate-pulse" : "")} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Desktop Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0 animate-slide-right">
            <div className="backdrop-blur-md bg-white/10 rounded-xl border border-white/20 p-4 shadow-2xl">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-semibold text-white animate-fade-in">Admin Panel</h2>
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    size="sm"
                    className="text-red-300 hover:text-red-100 hover:bg-red-500/20 transition-all duration-300 transform hover:scale-105"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    <span className="hidden xl:inline">Logout</span>
                  </Button>
                </div>
                <p className="text-sm text-blue-100/80">Manage your job board</p>
                <p className="text-xs text-blue-200/60 mt-1">Session expires in 24 hours</p>
              </div>
              <nav className="space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:translate-x-2 animate-fade-in-up',
                        isActive
                          ? 'bg-white/20 backdrop-blur-sm text-white shadow-lg border border-white/30'
                          : 'text-blue-100/80 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-white/20'
                      )}
                      style={{animationDelay: `${index * 0.1}s`}}
                    >
                      <Icon className={cn("h-5 w-5 transition-all duration-300", isActive ? "animate-pulse" : "group-hover:rotate-12")} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="backdrop-blur-md bg-white/10 rounded-xl border border-white/20 p-4 sm:p-6 shadow-2xl">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
