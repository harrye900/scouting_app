import React, { createContext, useState, useContext } from 'react';

const ProfileContext = createContext();

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};

export const ProfileProvider = ({ children }) => {
  const [profileData, setProfileData] = useState(null);

  const saveProfile = (data) => {
    setProfileData(data);
    // Also save to localStorage for persistence
    localStorage.setItem('profileData', JSON.stringify(data));
  };

  const loadProfile = () => {
    try {
      const saved = localStorage.getItem('profileData');
      if (saved) {
        setProfileData(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  return (
    <ProfileContext.Provider value={{ profileData, saveProfile, loadProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};