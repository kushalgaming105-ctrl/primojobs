import { ReactNode } from 'react';

interface AnimatedBackgroundProps {
  children: ReactNode;
  variant?: 'hero' | 'page';
}

export function AnimatedBackground({ children, variant = 'page' }: AnimatedBackgroundProps) {
  const isHero = variant === 'hero';
  
  return (
    <div className={`relative ${isHero ? 'min-h-screen' : 'min-h-screen'} bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800 overflow-hidden`}>
      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/90 via-purple-600/95 to-purple-800/90 -z-20" />
      
      {/* Animated floating orbs */}
      <div className="absolute inset-0 -z-10">
        {/* Large floating orbs */}
        <div 
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" 
          style={{animationDuration: '4s'}} 
        />
        <div 
          className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-white/3 rounded-full blur-2xl animate-pulse" 
          style={{animationDuration: '6s', animationDelay: '2s'}} 
        />
        <div 
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-300/10 rounded-full blur-xl animate-pulse" 
          style={{animationDuration: '5s', animationDelay: '1s'}} 
        />
        
        {/* Medium floating orbs */}
        <div 
          className="absolute top-20 left-1/3 w-48 h-48 bg-purple-300/8 rounded-full blur-2xl animate-bounce" 
          style={{animationDuration: '8s', animationDelay: '3s'}} 
        />
        <div 
          className="absolute bottom-20 right-1/5 w-56 h-56 bg-blue-200/6 rounded-full blur-xl animate-pulse" 
          style={{animationDuration: '7s', animationDelay: '4s'}} 
        />
        
        {/* Small floating particles */}
        <div 
          className="absolute top-1/3 left-1/5 w-32 h-32 bg-white/8 rounded-full blur-lg animate-ping" 
          style={{animationDuration: '3s', animationDelay: '1s'}} 
        />
        <div 
          className="absolute bottom-1/4 left-2/3 w-24 h-24 bg-purple-200/10 rounded-full blur-md animate-bounce" 
          style={{animationDuration: '5s', animationDelay: '2s'}} 
        />
        <div 
          className="absolute top-3/4 right-1/4 w-40 h-40 bg-blue-100/7 rounded-full blur-lg animate-pulse" 
          style={{animationDuration: '6s', animationDelay: '0.5s'}} 
        />
      </div>

      {/* Geometric animated shapes */}
      <div className="absolute inset-0 -z-5">
        <div 
          className="absolute top-16 right-16 w-12 h-12 bg-white/10 rotate-45 animate-spin" 
          style={{animationDuration: '20s'}} 
        />
        <div 
          className="absolute bottom-32 left-20 w-8 h-8 bg-blue-200/15 rotate-12 animate-pulse" 
          style={{animationDuration: '4s'}} 
        />
        <div 
          className="absolute top-1/2 left-16 w-6 h-6 bg-purple-200/20 rounded-full animate-ping" 
          style={{animationDuration: '3s', animationDelay: '1s'}} 
        />
        <div 
          className="absolute bottom-1/4 right-20 w-10 h-10 bg-white/8 rotate-45 animate-bounce" 
          style={{animationDuration: '4s', animationDelay: '2s'}} 
        />
      </div>

      {/* Floating lines/streaks */}
      <div className="absolute inset-0 -z-8">
        <div 
          className="absolute top-1/4 left-0 w-1 h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse" 
          style={{animationDuration: '3s', animationDelay: '1s'}} 
        />
        <div 
          className="absolute bottom-1/3 right-0 w-1 h-24 bg-gradient-to-b from-transparent via-blue-200/15 to-transparent animate-pulse" 
          style={{animationDuration: '4s', animationDelay: '2s'}} 
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}