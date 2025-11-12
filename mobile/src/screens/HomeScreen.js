import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const { user } = useAuth();
  const { profileData, loadProfile } = useProfile();
  const navigation = useNavigation();

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {/* Header with Logo */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>TH</Text>
          </View>
        </View>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput 
            style={styles.searchInput}
            placeholder="Search players, scouts, clubs..."
            placeholderTextColor="#666"
          />
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>💬</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileHeader}>
          {profileData?.photo ? (
            <Image source={{ uri: profileData.photo }} style={styles.profilePhoto} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoText}>👤</Text>
            </View>
          )}
          <View style={styles.profileInfo}>
            <Text style={styles.playerName}>{user?.username}</Text>
            <Text style={styles.position}>{profileData?.position || 'Football Player'}</Text>
            <Text style={styles.location}>{profileData?.location || 'Location'}</Text>
          </View>
        </View>
        <View style={styles.profileStats}>
          <Text style={styles.statText}>Profile views: 0</Text>
          <Text style={styles.statText}>Connections: 0</Text>
        </View>
      </View>

      {/* Post Creation */}
      <View style={styles.postCard}>
        <View style={styles.postHeader}>
          {profileData?.photo ? (
            <Image source={{ uri: profileData.photo }} style={styles.smallPhoto} />
          ) : (
            <View style={styles.smallPhotoPlaceholder}>
              <Text style={styles.smallPhotoText}>👤</Text>
            </View>
          )}
          <TextInput 
            style={styles.postInput}
            placeholder="Share your football journey..."
            placeholderTextColor="#666"
            multiline
          />
        </View>
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.postAction}>
            <Text style={styles.actionIcon}>📷</Text>
            <Text style={styles.actionText}>Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postAction}>
            <Text style={styles.actionIcon}>🎥</Text>
            <Text style={styles.actionText}>Video</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postAction}>
            <Text style={styles.actionIcon}>⚽</Text>
            <Text style={styles.actionText}>Match</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Feed Posts */}
      <View style={styles.feedPost}>
        <View style={styles.postAuthor}>
          <View style={styles.authorPhoto}>
            <Text style={styles.authorPhotoText}>SC</Text>
          </View>
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>Scout Connect</Text>
            <Text style={styles.postTime}>2h • 🌍</Text>
          </View>
        </View>
        <Text style={styles.postContent}>
          Welcome to Scout Connect! 🎉 Connect with scouts, showcase your skills, and take your football career to the next level.
        </Text>
        <View style={styles.postEngagement}>
          <TouchableOpacity style={styles.engagementButton}>
            <Text style={styles.engagementIcon}>👍</Text>
            <Text style={styles.engagementText}>Like</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.engagementButton}>
            <Text style={styles.engagementIcon}>💬</Text>
            <Text style={styles.engagementText}>Comment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.engagementButton}>
            <Text style={styles.engagementIcon}>🔄</Text>
            <Text style={styles.engagementText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Suggested Connections */}
      <View style={styles.suggestionsCard}>
        <Text style={styles.suggestionsTitle}>People you may know</Text>
        <View style={styles.suggestion}>
          <View style={styles.suggestionPhoto}>
            <Text style={styles.suggestionPhotoText}>JS</Text>
          </View>
          <View style={styles.suggestionInfo}>
            <Text style={styles.suggestionName}>John Scout</Text>
            <Text style={styles.suggestionRole}>Talent Scout at FC Barcelona</Text>
            <TouchableOpacity style={styles.connectButton}>
              <Text style={styles.connectText}>Connect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e8',
  },
  header: {
    backgroundColor: '#1a5f3f',
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#28a745',
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    marginRight: 15,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  logoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a5f3f',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: '#1a5f3f',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  profileCard: {
    backgroundColor: 'white',
    marginTop: 2,
    borderRadius: 8,
    marginHorizontal: 15,
    padding: 15,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  photoPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  photoText: {
    fontSize: 24,
  },
  profileInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  position: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  profileStats: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statText: {
    fontSize: 12,
    color: '#1a5f3f',
    marginBottom: 2,
  },
  postCard: {
    backgroundColor: 'white',
    marginTop: 4,
    borderRadius: 8,
    marginHorizontal: 15,
    padding: 15,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  smallPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  smallPhotoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  smallPhotoText: {
    fontSize: 16,
  },
  postInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    minHeight: 40,
    textAlignVertical: 'top',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e8f5e8',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#1a5f3f',
    fontWeight: '500',
  },
  feedPost: {
    backgroundColor: 'white',
    marginTop: 4,
    borderRadius: 8,
    marginHorizontal: 15,
    padding: 15,
  },
  postAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  authorPhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#28a745',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  authorPhotoText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  postTime: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  postContent: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 15,
  },
  postEngagement: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  engagementButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  engagementIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  engagementText: {
    fontSize: 14,
    color: '#1a5f3f',
    fontWeight: '500',
  },
  suggestionsCard: {
    backgroundColor: 'white',
    marginTop: 4,
    borderRadius: 8,
    marginHorizontal: 15,
    padding: 15,
    marginBottom: 20,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  suggestionPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a5f3f',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  suggestionPhotoText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  suggestionInfo: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  suggestionRole: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    marginBottom: 8,
  },
  connectButton: {
    backgroundColor: '#1a5f3f',
    borderWidth: 1,
    borderColor: '#1a5f3f',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  connectText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  headerIcons: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  iconButton: {
    marginLeft: 8,
    padding: 8,
  },
  iconText: {
    fontSize: 20,
    color: 'white',
  },
});