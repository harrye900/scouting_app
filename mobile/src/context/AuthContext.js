import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await SecureStore.getItemAsync('token');
      const userType = await SecureStore.getItemAsync('userType');
      const userId = await SecureStore.getItemAsync('userId');
      const username = await SecureStore.getItemAsync('username');

      if (token && userType && userId && username) {
        setUser({ token, userType, userId, username });
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (userData) => {
    console.log('Login data:', userData);
    const { token, userType, id, username } = userData;
    
    try {
      await SecureStore.setItemAsync('token', token);
      await SecureStore.setItemAsync('userType', userType);
      await SecureStore.setItemAsync('userId', id.toString());
      await SecureStore.setItemAsync('username', username);
      
      const newUser = { token, userType, userId: id, username };
      setUser(newUser);
      console.log('User logged in successfully:', newUser);
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('userType');
      await SecureStore.deleteItemAsync('userId');
      await SecureStore.deleteItemAsync('username');
      
      setUser(null);
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};