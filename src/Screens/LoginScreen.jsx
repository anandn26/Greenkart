import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, KeyboardAvoidingView,
  Platform, Keyboard, TouchableWithoutFeedback, ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Svg, { Defs, ClipPath, Path, Image as SvgImage } from 'react-native-svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';
const FIREBASE_API_KEY = 'AIzaSyBYJwL68R83zm4DEp_IabyocRX7_1CTIBs';

const TopCurvedImage = () => (
  <View style={{ height: 240, width: '100%' }}>
    <Svg
      height="240"
      width="100%"
      viewBox="0 0 375 240"
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs>
        <ClipPath id="clip">
          <Path d="M0,0 L0,180 Q187.5,240 375,180 L375,0 Z" />
        </ClipPath>
      </Defs>
      <SvgImage
        href={{ uri: 'https://i.pinimg.com/736x/03/fa/cc/03facc594732750b23f0bf792b5d24b2.jpg' }}
        width="375"
        height="240"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#clip)"
      />
    </Svg>
  </View>
);

export default function LoginScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorFullName, setErrorFullName] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [firebaseError, setFirebaseError] = useState(''); // New firebase error state

  useEffect(() => {
    const checkLoggedIn = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomTabs' }],
          });
        }
      } catch (e) {
        console.log('Error reading userData from AsyncStorage', e);
      }
    };
    checkLoggedIn();
  }, []);

  const validate = () => {
    let valid = true;
    setErrorFullName('');
    setErrorEmail('');
    setErrorPassword('');
    setFirebaseError('');

    if (!email.trim()) {
      setErrorEmail('Email is required');
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErrorEmail('Enter a valid email');
      valid = false;
    }

    if (!password) {
      setErrorPassword('Password is required');
      valid = false;
    } else if (password.length < 6) {
      setErrorPassword('Password must be at least 6 characters');
      valid = false;
    }

    if (!isLogin && !fullName.trim()) {
      setErrorFullName('Full name is required');
      valid = false;
    }

    return valid;
  };

  const handleAuth = async () => {
    if (!validate()) return;

    try {
      setFirebaseError('');
      let authResponse;

      if (isLogin) {
        authResponse = await axios.post(
          `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
          {
            email: email.trim(),
            password,
            returnSecureToken: true,
          }
        );
      } else {
        authResponse = await axios.post(
          `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_API_KEY}`,
          {
            email: email.trim(),
            password,
            returnSecureToken: true,
          }
        );
      }

      const { localId: uid } = authResponse.data;

      if (!isLogin) {
        await axios.put(`${URL}/users/${uid}.json`, {
          fullName: fullName.trim(),
          email: email.trim(),
        });
      }

      await AsyncStorage.setItem('userData', JSON.stringify({ uid, email }));

      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomTabs' }],
      });
    } catch (error) {
      console.log('Firebase Auth error:', error.response?.data || error.message);
      // Show Firebase error under inputs
      setFirebaseError(error.response?.data?.error?.message || 'Authentication failed');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.container}>
          <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

          <TopCurvedImage />

          <ScrollView
            contentContainerStyle={styles.formContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>{isLogin ? '🍃 Welcome back!' : '🌱 Register'}</Text>
            <Text style={styles.subtitle}>
              {isLogin ? 'Login to your green account' : 'Sign up to get started'}
            </Text>

            {!isLogin && (
              <>
                <View style={styles.inputWrapper}>
                  <Ionicons name="person" size={20} color="#16a34a" style={styles.icon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#666"
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>
                {errorFullName ? <Text style={styles.errorText}>{errorFullName}</Text> : null}
              </>
            )}

            <View style={styles.inputWrapper}>
              <Ionicons name="mail" size={20} color="#16a34a" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#666"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            {errorEmail ? <Text style={styles.errorText}>{errorEmail}</Text> : null}

            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed" size={20} color="#16a34a" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#666"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye' : 'eye-off'}
                  size={20}
                  color="#999"
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
            {errorPassword ? <Text style={styles.errorText}>{errorPassword}</Text> : null}

            {/* Firebase error message */}
            {firebaseError ? <Text style={[styles.errorText, { textAlign: 'center', marginTop: 8 }]}>{firebaseError}</Text> : null}

            <TouchableOpacity style={styles.loginButton} onPress={handleAuth}>
              <Text style={styles.loginText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
            </TouchableOpacity>

            <Text style={styles.bottomText}>
              {isLogin ? "Don’t have an account? " : 'Already have an account? '}
              <Text style={styles.signupLink} onPress={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Sign up' : 'Login'}
              </Text>
            </Text>
          </ScrollView>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(22, 163, 74, 0.4)',
  },
  formContainer: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#f0fdf4',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#14532d',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#0d0f0eff',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#16a34a',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    marginLeft: 8,
    color: '#000',
  },
  icon: {
    marginRight: 4,
  },
  eyeIcon: {
    marginLeft: 8,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
    marginLeft: 5,
    fontSize: 13,
  },
  loginButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#14532d',
  },
  signupLink: {
    color: '#16a34a',
    fontWeight: 'bold',
  },
});
