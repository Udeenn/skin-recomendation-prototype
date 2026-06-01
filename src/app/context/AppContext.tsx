import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  skinType?: string;
  concerns?: string[];
  allergies?: string[];
}

interface SkinAnalysis {
  id: string;
  date: string;
  skinType: string;
  concerns: string[];
  allergies: string[];
  recommendations: string[];
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (name: string, email: string, password: string) => void;
  updateProfile: (data: Partial<User>) => void;
  analyses: SkinAnalysis[];
  addAnalysis: (analysis: SkinAnalysis) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [analyses, setAnalyses] = useState<SkinAnalysis[]>([]);

  const login = (email: string, password: string) => {
    // Mock login - in production this would call an API
    const mockUser: User = {
      id: '1',
      name: 'Sarah Johnson',
      email: email,
      role: email.includes('admin') ? 'admin' : 'user',
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const register = (name: string, email: string, password: string) => {
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: 'user',
    };
    setUser(newUser);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const addAnalysis = (analysis: SkinAnalysis) => {
    setAnalyses([analysis, ...analyses]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        updateProfile,
        analyses,
        addAnalysis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
