// Simple admin authentication system
const ADMIN_PASSWORD = 'qwerty';
const AUTH_KEY = 'admin_authenticated';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export interface AuthState {
  isAuthenticated: boolean;
  timestamp?: number;
}

export const authManager = {
  // Check if user is currently authenticated
  isAuthenticated(): boolean {
    try {
      const authData = localStorage.getItem(AUTH_KEY);
      if (!authData) return false;

      const { isAuthenticated, timestamp }: AuthState = JSON.parse(authData);
      
      // Check if session has expired
      if (timestamp && Date.now() - timestamp > SESSION_DURATION) {
        this.logout();
        return false;
      }

      return isAuthenticated;
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  },

  // Authenticate with password
  login(password: string): boolean {
    if (password === ADMIN_PASSWORD) {
      const authState: AuthState = {
        isAuthenticated: true,
        timestamp: Date.now()
      };
      
      localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
      return true;
    }
    return false;
  },

  // Logout and clear session
  logout(): void {
    localStorage.removeItem(AUTH_KEY);
  },

  // Extend session (refresh timestamp)
  refreshSession(): void {
    if (this.isAuthenticated()) {
      const authState: AuthState = {
        isAuthenticated: true,
        timestamp: Date.now()
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
    }
  }
};