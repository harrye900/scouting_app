import React, { useEffect, useState } from 'react';
import { Alert, View, TouchableOpacity, Text, StyleSheet, ScrollView, Image } from 'react-native';
import ProfileForm from './ProfileForm';
import { useProfile } from '../context/ProfileContext';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { profileData, loadProfile } = useProfile();
  const { user, logout } = useAuth();

  useEffect(() => {
    loadProfile();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'Password change functionality coming soon!');
  };

  const handlePrivacySettings = () => {
    Alert.alert('Privacy Settings', 'Privacy settings functionality coming soon!');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.textSection}>
            <Text style={styles.username}>{user?.username}</Text>
          </View>
          {profileData?.photo && (
            <View style={styles.photoSection}>
              <Image source={{ uri: profileData.photo }} style={styles.profilePhoto} />
            </View>
          )}
        </View>
      </View>



      {profileData && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Details</Text>
          <View style={styles.profileCard}>
            <Text style={styles.profileText}>Age: {profileData.age}</Text>
            <Text style={styles.profileText}>Location: {profileData.location}</Text>
            <Text style={styles.profileText}>Position: {profileData.position}</Text>
            <Text style={styles.profileText}>Club: {profileData.club}</Text>
            <Text style={styles.profileText}>Height: {profileData.height}cm</Text>
            <Text style={styles.profileText}>Weight: {profileData.weight}kg</Text>
            {profileData.bio && <Text style={styles.bioText}>Bio: {profileData.bio}</Text>}
          </View>
          
          <TouchableOpacity 
            style={styles.editButton} 
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      )}

      {profileData?.videos && profileData.videos.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Videos ({profileData.videos.length})</Text>
          <View style={styles.videosContainer}>
            {profileData.videos.map((video) => (
              <View key={video.id} style={styles.videoCard}>
                <Text style={styles.videoIcon}>🎥</Text>
                <View style={styles.videoInfo}>
                  <Text style={styles.videoName}>{video.name}</Text>
                  <Text style={styles.videoType}>{video.type}</Text>
                  {video.size && <Text style={styles.videoSize}>{video.size}</Text>}
                </View>
              </View>
            ))}
          </View>
        </View>
      )}


      
      {/* Account Section */}
      <View style={styles.accountSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: 20,
    paddingVertical: 40,
    paddingTop: 60,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textSection: {
    flex: 1,
  },
  photoSection: {
    marginLeft: 20,
  },
  profilePhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  greeting: {
    fontSize: 16,
    color: '#e8f5e8',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  profileCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  bioText: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    fontStyle: 'italic',
  },
  videosContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  videoIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  videoInfo: {
    flex: 1,
  },
  videoName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  videoType: {
    fontSize: 14,
    color: '#28a745',
    marginTop: 2,
  },
  videoSize: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  accountSection: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
  },
  accountTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  accountItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  accountText: {
    fontSize: 16,
    color: '#333',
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
  defaultPhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  photoPlaceholder: {
    fontSize: 30,
  },
  editButton: {
    backgroundColor: '#1a5f3f',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});