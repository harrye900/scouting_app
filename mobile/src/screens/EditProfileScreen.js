import React, { useState, useRef } from 'react';
import { Alert, View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import ProfileForm from './ProfileForm';
import { useProfile } from '../context/ProfileContext';
import { useAuth } from '../context/AuthContext';

export default function EditProfileScreen({ navigation }) {
  const { profileData, saveProfile } = useProfile();
  const { logout } = useAuth();
  const scrollViewRef = useRef(null);
  const [showUpArrow, setShowUpArrow] = useState(false);
  const [showDownArrow, setShowDownArrow] = useState(true);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const handleSave = (data) => {
    saveProfile(data);
    Alert.alert('Success', 'Profile saved successfully!');
    navigation.goBack();
  };

  const handleAccountSettings = () => {
    setShowAccountSettings(!showAccountSettings);
  };

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'Password change functionality coming soon!');
  };

  const handleSecurity = () => {
    Alert.alert('Security', 'Security settings functionality coming soon!');
  };

  const handlePrivacy = () => {
    Alert.alert('Privacy', 'Privacy settings functionality coming soon!');
  };

  const handleEmailAddress = () => {
    Alert.alert('Email Address', 'Email address management coming soon!');
  };

  const handlePhoneNumbers = () => {
    Alert.alert('Phone Numbers', 'Phone number management coming soon!');
  };

  const handleDevice = () => {
    Alert.alert('Device', 'Device management coming soon!');
  };

  const handleTwoFactor = () => {
    Alert.alert('Two-Factor Authentication', 'Two-factor authentication setup coming soon!');
  };

  const handlePasskeys = () => {
    Alert.alert('Passkeys', 'Passkeys management coming soon!');
  };

  const handleEditProfile = () => {
    setShowProfileForm(!showProfileForm);
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await logout();
              console.log('Logout completed');
            } catch (error) {
              console.error('Logout error:', error);
            }
          }
        },
      ]
    );
  };

  const handleScroll = (event) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const isAtTop = contentOffset.y <= 0;
    const isAtBottom = contentOffset.y >= contentSize.height - layoutMeasurement.height - 50;
    
    setShowUpArrow(!isAtTop);
    setShowDownArrow(!isAtBottom);
  };

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
      </View>



      {/* Profile Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 Profile Settings</Text>
        <View style={styles.accountCard}>
          <TouchableOpacity style={styles.accountItem} onPress={handleEditProfile}>
            <Text style={styles.accountText}>Edit Profile</Text>
            <Text style={styles.arrow}>{showProfileForm ? '▲' : '›'}</Text>
          </TouchableOpacity>
        </View>
        
        {showProfileForm && (
          <View style={styles.profileFormContainer}>
            <ProfileForm 
              onBack={() => setShowProfileForm(false)} 
              onSave={handleSave}
              initialData={profileData}
              noScroll={true}
            />
          </View>
        )}
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚙️ Account Settings</Text>
        <View style={styles.accountCard}>
          <TouchableOpacity style={styles.accountItem} onPress={handleAccountSettings}>
            <Text style={styles.accountText}>Account Settings</Text>
            <Text style={styles.arrow}>{showAccountSettings ? '▲' : '›'}</Text>
          </TouchableOpacity>
        </View>
        
        {showAccountSettings && (
          <View style={styles.profileFormContainer}>
            <TouchableOpacity style={styles.accountItem} onPress={handleEmailAddress}>
              <Text style={styles.accountText}>Email Address</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handlePhoneNumbers}>
              <Text style={styles.accountText}>Phone Numbers</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handleChangePassword}>
              <Text style={styles.accountText}>Change Password</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handleDevice}>
              <Text style={styles.accountText}>Device</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handleTwoFactor}>
              <Text style={styles.accountText}>Two-Factor Authentication</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handlePasskeys}>
              <Text style={styles.accountText}>Passkeys</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handleSecurity}>
              <Text style={styles.accountText}>Security</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handlePrivacy}>
              <Text style={styles.accountText}>Privacy</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Logout Section */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <View style={{ paddingBottom: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a5f3f',
    padding: 15,
    paddingTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 14,
    color: 'white',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  section: {
    marginTop: 15,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a5f3f',
    marginBottom: 10,
  },
  accountCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
  },
  accountItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  accountText: {
    fontSize: 14,
    color: '#1a5f3f',
  },
  arrow: {
    fontSize: 16,
    color: '#28a745',
  },
  profileFormContainer: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
  },
  logoutButton: {
    backgroundColor: '#ff6b35',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});