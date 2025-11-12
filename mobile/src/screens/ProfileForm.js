import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';

export default function ProfileForm({ onBack, onSave, initialData, noScroll = false }) {
  const [profile, setProfile] = useState(initialData || {
    age: '',
    location: '',
    position: '',
    club: '',
    height: '',
    weight: '',
    bio: '',
  });
  const [selectedPhoto, setSelectedPhoto] = useState(initialData?.photo || null);
  const [uploadedVideos, setUploadedVideos] = useState(initialData?.videos || []);

  const handleInputChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const handlePhotoUpload = () => {
    // Create file input for web
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setSelectedPhoto(e.target.result);
          Alert.alert('Success', `Photo "${file.name}" uploaded successfully!`);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleVideoUpload = (type) => {
    const videoTypes = {
      skills: 'Skills Video',
      highlights: 'Match Highlights'
    };
    
    // Create file input for web
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'video/*';
    input.onchange = (event) => {
      const file = event.target.files[0];
      if (file) {
        const newVideo = {
          id: Date.now(),
          type: videoTypes[type],
          name: file.name,
          size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
        };
        
        setUploadedVideos([...uploadedVideos, newVideo]);
        Alert.alert('Success', `${videoTypes[type]} "${file.name}" uploaded successfully!`);
      }
    };
    input.click();
  };

  const handleSave = () => {
    const profileWithMedia = {
      ...profile,
      photo: selectedPhoto,
      videos: uploadedVideos
    };
    
    if (onSave) {
      onSave(profileWithMedia);
    }
  };

  const content = (
    <>
      <View style={styles.header}>
        <Text style={styles.title}>Complete Your Profile</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.photoSection}>
          <View style={styles.photoPlaceholder}>
            {selectedPhoto ? (
              <Image source={{ uri: selectedPhoto }} style={styles.profilePhoto} />
            ) : (
              <>
                <Text style={styles.photoText}>📷</Text>
                <Text style={styles.photoLabel}>Add Photo</Text>
              </>
            )}
          </View>
          <TouchableOpacity style={styles.uploadButton} onPress={handlePhotoUpload}>
            <Text style={styles.uploadText}>
              {selectedPhoto ? 'Change Photo' : 'Upload Photo'}
            </Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Age"
          value={profile.age}
          onChangeText={(value) => handleInputChange('age', value)}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Location (City, Country)"
          value={profile.location}
          onChangeText={(value) => handleInputChange('location', value)}
        />

        <TextInput
          style={styles.input}
          placeholder="Position (e.g., Forward, Midfielder)"
          value={profile.position}
          onChangeText={(value) => handleInputChange('position', value)}
        />

        <TextInput
          style={styles.input}
          placeholder="Current Club"
          value={profile.club}
          onChangeText={(value) => handleInputChange('club', value)}
        />

        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Height (cm)"
            value={profile.height}
            onChangeText={(value) => handleInputChange('height', value)}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Weight (kg)"
            value={profile.weight}
            onChangeText={(value) => handleInputChange('weight', value)}
            keyboardType="numeric"
          />
        </View>

        <TextInput
          style={[styles.input, styles.bioInput]}
          placeholder="Tell us about yourself and your football journey..."
          value={profile.bio}
          onChangeText={(value) => handleInputChange('bio', value)}
          multiline
          numberOfLines={4}
        />

        <View style={styles.videoSection}>
          <Text style={styles.sectionTitle}>Soccer Videos</Text>
          <TouchableOpacity style={styles.videoButton} onPress={() => handleVideoUpload('skills')}>
            <Text style={styles.videoText}>🎥 Upload Skills Video</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.videoButton} onPress={() => handleVideoUpload('highlights')}>
            <Text style={styles.videoText}>🎥 Upload Match Highlights</Text>
          </TouchableOpacity>
          
          {uploadedVideos.length > 0 && (
            <View style={styles.uploadedVideos}>
              <Text style={styles.uploadedTitle}>Uploaded Videos:</Text>
              {uploadedVideos.map((video) => (
                <View key={video.id} style={styles.videoItem}>
                  <Text style={styles.videoItemText}>✓ {video.name}</Text>
                  {video.size && <Text style={styles.videoSize}>{video.size}</Text>}
                </View>
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Save Profile</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 50 }} />
    </>
  );

  if (noScroll) {
    return <View style={styles.formContainer}>{content}</View>;
  }

  return (
    <ScrollView style={styles.container}>
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a5f3f',
    paddingHorizontal: 10,
    paddingVertical: 5,
    paddingTop: 25,
  },
  backButton: {
    marginBottom: 10,
  },
  backText: {
    color: '#ffffff',
    fontSize: 16,
  },
  title: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  form: {
    padding: 4,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 4,
  },
  photoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  photoText: {
    fontSize: 16,
  },
  photoLabel: {
    fontSize: 12,
    color: '#666',
  },
  uploadButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  uploadText: {
    color: 'white',
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'white',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 3,
    marginBottom: 3,
    fontSize: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  bioInput: {
    height: 30,
    textAlignVertical: 'top',
  },
  videoSection: {
    marginTop: 3,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  videoButton: {
    backgroundColor: '#28a745',
    padding: 4,
    borderRadius: 3,
    marginBottom: 2,
    alignItems: 'center',
  },
  videoText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#ff6b35',
    padding: 4,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 3,
  },
  saveText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  profilePhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  uploadedVideos: {
    marginTop: 15,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  uploadedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  videoItem: {
    paddingVertical: 5,
  },
  videoItemText: {
    fontSize: 14,
    color: '#28a745',
    fontWeight: '500',
  },
  videoSize: {
    fontSize: 12,
    color: '#666',
    marginLeft: 20,
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    overflow: 'hidden',
  },
});