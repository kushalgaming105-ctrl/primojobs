import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Settings, Briefcase, Home } from 'lucide-react';

export function Navbar() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-navy-900/95 border-b border-white/10 animate-slide-down">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo and Website Name */}
          <Link 
            to="/" 
            className="flex items-center gap-2 sm:gap-3 group transition-all duration-300 transform hover:scale-105"
          >
            <img
              src="https://i.ibb.co/QvZtB5BW/Whats-App-Image-2025-12-15-at-6-10-26-PM.jpg"
              alt="PRIMOJOBS Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover shadow-lg group-hover:shadow-xl transition-all duration-300 animate-pulse-subtle border border-white/20"
              onError={(e) => {
                // Fallback to original icon if image fails to load
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 animate-pulse-subtle hidden">
              <Briefcase className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="text-lg sm:text-xl font-bold transition-all duration-300 drop-shadow-lg">
                <span className="text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
                  PRIMO
                </span>
                <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                  JOBS
                </span>
              </div>
              <span className="text-xs text-blue-200/80 -mt-1 hidden sm:block">
                Find Your Dream Job
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-6">
            {/* Home Link (only show on admin pages) */}
            {isAdminPage && (
              <Link
                to="/"
                className="flex items-center gap-1 sm:gap-2 text-blue-100/80 hover:text-white transition-all duration-300 transform hover:scale-105 hover:translate-x-1"
              >
                <Home className="h-4 w-4" />
                <span className="text-sm font-medium hidden sm:inline">Home</span>
              </Link>
            )}

            {/* Admin Panel Button */}
            {!isAdminPage ? (
              <Link to="/admin">
                <Button 
                  variant="outline"
                  size="sm"
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105 animate-bounce-in text-xs sm:text-sm px-2 sm:px-4"
                >
                  <Settings className="h-4 w-4 sm:mr-2 animate-spin-slow" />
                  <span className="hidden sm:inline">Admin Panel</span>
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2 text-blue-100/80">
                <Settings className="h-4 w-4 animate-pulse" />
                <span className="text-sm font-medium hidden sm:inline">Admin Mode</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}