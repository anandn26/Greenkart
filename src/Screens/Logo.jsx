import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/1200x/f5/34/43/f53443851e9d38a6ce89da566128c116.jpg',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <View style={styles.overlay}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>WELCOME{'\n'}TO{'\n'}GREENCART</Text>
        </View>

       
        <View style={styles.plantBreatheContainer}>
          <Ionicons name="leaf" size={18} color="#2F755B" />
          <Text style={styles.plantBreatheText}>FROM JARVIS</Text>
        </View>

        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    width: '100%',
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'left',
  },
  plantBreatheContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  plantBreatheText: {
    color: '#f0ffff',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 6,
    textAlign: 'center',
  },
  getStartedButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 30,
  },
  getStartedText: {
    color: '#2F755B',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});