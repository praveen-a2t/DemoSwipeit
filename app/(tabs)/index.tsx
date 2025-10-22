import React, { useState, useEffect } from 'react';
import { StatusBar } from "expo-status-bar";
import { Text, View, StyleSheet, Button } from "react-native";
import { GoogleSignin, GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { initializeAuth, getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithCredential, signOut } from '@react-native-firebase/auth';
import { getApp } from '@react-native-firebase/app';
import Header from "./Header";

export default function HomeScreen() {
  // Set an initializing state whilst Firebase connects
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  // Initialize Firebase Auth using the modular API
  const app = getApp();
  const authInstance = getAuth(app);

  // Configure Google Sign-In once
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '729702387083-3n0ns5sho829t6th6lgv2b77ofq4f75k.apps.googleusercontent.com',
    });
  }, []);

  // Handle user state changes
  function handleAuthStateChanged(currentUser) {
    setUser(currentUser);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(authInstance, handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  // Google sign-in function
  const onGoogleButtonPress = async () => {
    try {
      // Check Google Play services
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

      // Get user's ID token
      const signInResult = await GoogleSignin.signIn();
      let idToken = signInResult.data?.idToken || signInResult.idToken;
      if (!idToken) throw new Error('No ID token found');

      // Create Google credential
      const googleCredential = GoogleAuthProvider.credential(idToken);

      // Sign in user with Firebase
      const userSignIn = await signInWithCredential(authInstance, googleCredential);
      console.log('Firebase user signed in:', userSignIn.user);
    } catch (error) {
      console.error('Google Sign-In error:', error);
    }
  };

  // Sign out function
  const handleSignOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await signOut(authInstance);
      console.log('Signed out from Google');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (initializing) return null;

  if (!user) {
    return (
      <View style={styles.container}>
        <Header />
        <GoogleSigninButton
          style={{ width: 300, height: 65, marginTop: 300 }}
          onPress={onGoogleButtonPress}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <View style={{ marginTop: 100, alignItems: 'center' }}>
        <Text style={{ fontSize: 23, fontWeight: 'bold',marginBottom:10 }}>
          Welcome {user.displayName}
        </Text>
        <Button  title="Sign out" onPress={handleSignOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
});
