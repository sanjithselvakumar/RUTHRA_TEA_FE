import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginApi, registerApi, getCurrentUserApi, logoutApi, updateProfileApi } from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('ruthra_token'));
  const [loading, setLoading] = useState(true);

  // Check authentication status on startup / browser refresh
  useEffect(() => {
    let isMounted = true;
    const initAuth = async () => {
      const storedToken = localStorage.getItem('ruthra_token');
      if (storedToken) {
        try {
          const res = await getCurrentUserApi();
          if (res.success && res.data?.user) {
            if (isMounted) {
              setUser(res.data.user);
              setToken(storedToken);
            }
          } else {
            // Invalid or expired token
            localStorage.removeItem('ruthra_token');
            if (isMounted) {
              setUser(null);
              setToken(null);
            }
          }
        } catch (err) {
          console.warn('Auth check error:', err);
          localStorage.removeItem('ruthra_token');
          if (isMounted) {
            setUser(null);
            setToken(null);
          }
        }
      } else {
        if (isMounted) {
          setUser(null);
          setToken(null);
        }
      }
      if (isMounted) setLoading(false);
    };

    initAuth();

    return () => { isMounted = false; };
  }, []);

  // Handle Login
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await loginApi(email, password);
      if (res.success && res.data?.token) {
        localStorage.setItem('ruthra_token', res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        setLoading(false);
        return { success: true, message: res.message || 'Login successful', user: res.data.user };
      } else {
        setLoading(false);
        return { success: false, message: res.message || 'Login failed. Please check credentials.' };
      }
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message || 'An unexpected error occurred during login.' };
    }
  };

  // Handle Registration
  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await registerApi(userData);
      if (res.success && res.data?.token) {
        localStorage.setItem('ruthra_token', res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        setLoading(false);
        return { success: true, message: res.message || 'Registration successful', user: res.data.user };
      } else {
        setLoading(false);
        return { success: false, message: res.message || 'Registration failed.' };
      }
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message || 'An unexpected error occurred during registration.' };
    }
  };

  // Handle Profile Update
  const updateProfile = async (profileData) => {
    try {
      const res = await updateProfileApi(profileData);
      if (res.success && res.data?.user) {
        setUser(res.data.user);
        return { success: true, message: res.message || 'Profile updated successfully', user: res.data.user };
      } else {
        return { success: false, message: res.message || 'Failed to update profile.' };
      }
    } catch (err) {
      return { success: false, message: err.message || 'Profile update error.' };
    }
  };

  // Handle Logout
  const logout = async () => {
    try {
      await logoutApi();
    } catch (e) {
      // Ignore API errors on logout
    }
    localStorage.removeItem('ruthra_token');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
