import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { Text, View } from 'react-native';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import PlayerDashboard from '../screens/PlayerDashboard';
import ScoutDashboard from '../screens/ScoutDashboard';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import HomeScreen from '../screens/HomeScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const PlayerTabs = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainTabs">
      {() => (
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Home') {
                iconName = '🏠';
              } else if (route.name === 'Profile') {
                iconName = '👤';
              }
              return <Text style={{ fontSize: 20 }}>{iconName}</Text>;
            },
            tabBarActiveTintColor: '#1a5f3f',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      )}
    </Stack.Screen>
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
  </Stack.Navigator>
);

const ScoutTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Dashboard') {
          iconName = '🏠';
        } else if (route.name === 'Search') {
          iconName = '🔍';
        } else if (route.name === 'Reports') {
          iconName = '📄';
        }
        return <Text style={{ fontSize: 20 }}>{iconName}</Text>;
      },
      tabBarActiveTintColor: '#1a5f3f',
      tabBarInactiveTintColor: 'gray',
    })}
  >
    <Tab.Screen name="Dashboard" component={ScoutDashboard} />
    <Tab.Screen name="Search" component={ScoutDashboard} />
    <Tab.Screen name="Reports" component={ScoutDashboard} />
  </Tab.Navigator>
);

export default function AppNavigator() {
  const { user, loading } = useAuth();

  console.log('AppNavigator - user:', user);
  console.log('AppNavigator - loading:', loading);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : user.userType === 'PLAYER' ? (
        <Stack.Screen name="PlayerApp" component={PlayerTabs} />
      ) : (
        <Stack.Screen name="ScoutApp" component={ScoutTabs} />
      )}
    </Stack.Navigator>
  );
}