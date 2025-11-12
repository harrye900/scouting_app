import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import * as SecureStore from 'expo-secure-store';

export default function RegisterScreen({ navigation }) {
  const [userType, setUserType] = useState('PLAYER');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleRegister = async () => {
    const { username, email, password, firstName, lastName } = formData;
    
    if (!username || !email || !password || !firstName || !lastName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      // Save user credentials for login
      const savedUsersStr = await SecureStore.getItemAsync('registeredUsers') || '[]';
      const savedUsers = JSON.parse(savedUsersStr);
      const newUser = {
        id: Date.now(),
        username: username,
        password: password,
        email: email,
        firstName: firstName,
        lastName: lastName,
        userType: userType
      };
      
      // Check if username already exists
      if (savedUsers.find(u => u.username === username)) {
        Alert.alert('Error', 'Username already exists');
        return;
      }
      
      savedUsers.push(newUser);
      await SecureStore.setItemAsync('registeredUsers', JSON.stringify(savedUsers));
      
      const loginResponse = {
        token: 'register-token-' + Date.now(),
        userType: userType,
        id: newUser.id,
        username: username
      };
      
      console.log('Registration successful:', loginResponse);
      Alert.alert('Success', 'Registration successful!');
      await login(loginResponse);
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Registration Failed', 'Please try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <View style={styles.userTypeContainer}>
        <TouchableOpacity
          style={[styles.userTypeButton, userType === 'PLAYER' && styles.active]}
          onPress={() => setUserType('PLAYER')}
        >
          <Text style={[styles.userTypeText, userType === 'PLAYER' && styles.activeText]}>
            Player
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.userTypeButton, userType === 'SCOUT' && styles.active]}
          onPress={() => setUserType('SCOUT')}
        >
          <Text style={[styles.userTypeText, userType === 'SCOUT' && styles.activeText]}>
            Scout
          </Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={formData.username}
        onChangeText={(value) => handleInputChange('username', value)}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={(value) => handleInputChange('email', value)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={formData.password}
        onChangeText={(value) => handleInputChange('password', value)}
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={formData.firstName}
        onChangeText={(value) => handleInputChange('firstName', value)}
      />

      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={formData.lastName}
        onChangeText={(value) => handleInputChange('lastName', value)}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? 'Creating Account...' : `Register as ${userType}`}
        </Text>
      </TouchableOpacity>



      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>Already have an account? Sign In</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    paddingVertical: 50,
    backgroundColor: '#1a5f3f',
    backgroundImage: 'linear-gradient(135deg, #1a5f3f 0%, #2d8f5f 50%, #4caf50 100%)',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#ffffff',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 4,
  },
  userTypeContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    marginHorizontal: 5,
  },
  active: {
    backgroundColor: '#ff6b35',
    borderColor: '#ff6b35',
  },
  userTypeText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#ffffff',
  },
  activeText: {
    color: 'white',
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  button: {
    backgroundColor: '#ff6b35',
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  linkText: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});