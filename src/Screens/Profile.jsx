import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Modal,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { launchImageLibrary } from 'react-native-image-picker';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';

const sections = [
  {
    title: 'Account Settings',
    data: [{ icon: 'person-outline', label: 'Edit Profile', screen: 'EditProfile' }],
  },
  {
    title: 'My Activity',
    data: [
      { icon: 'cart-outline', label: 'My Orders', screen: 'MyOrders' },
      { icon: 'heart-outline', label: 'Wishlist', screen: 'Wishlist' },
      { icon: 'eye-outline', label: 'Tips Section', screen: 'TipsSection' },
    ],
  },
  {
    title: 'Help & Support',
    data: [
      { icon: 'call-outline', label: 'Contact Us', screen: 'ContactUs' },
      { icon: 'help-circle-outline', label: 'FAQs', screen: 'Faqs' },
    ],
  },
  {
    title: 'Earn with Greenkart',
    data: [
      { icon: 'cash-outline', label: 'Seller Policies', screen: 'SellerPolicies' },
      { icon: 'pricetag-outline', label: 'Sell with Greenkart', screen: 'SellWithGreenkart' },
    ],
  },
];

export default function Profile({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('userData');
        const storedPic = await AsyncStorage.getItem('profilePic');
        if (storedPic) setProfilePic(storedPic);

        if (storedData) {
          const { uid } = JSON.parse(storedData);
          const res = await axios.get(`${URL}/users/${uid}.json`);
          if (res.data) {
            setName(res.data.fullName || '');
            setEmail(res.data.email || '');
          }
        }
      } catch (error) {
        console.log('Error fetching user data:', error);
      }
    };
    fetchUserData();
  }, []);

  const pickImage = async () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      async (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error:', response.errorMessage);
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setProfilePic(uri);
          await AsyncStorage.setItem('profilePic', uri);
        }
      }
    );
  };

  const handleNavigate = (screen) => {
    navigation.navigate(screen);
  };

  const handleLogoutConfirm = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('profilePic');
      const rootNavigation = navigation.getParent()?.getParent();
      if (rootNavigation?.reset) {
        rootNavigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerTitle}>My Account</Text>

        <View style={styles.profileCard}>
          <Image
            source={{
              uri: profilePic || 'https://via.placeholder.com/100',
            }}
            style={styles.profileImage}
          />

          <TouchableOpacity
            style={styles.updatePicButton}
            activeOpacity={0.7}
            onPress={pickImage}
          >
            <Text style={styles.updatePicText}>Update Profile Picture</Text>
          </TouchableOpacity>

          <Text style={styles.profileName}>{name || 'Loading...'}</Text>
          <Text style={styles.profileEmail}>{email || ''}</Text>
        </View>

        {sections.map((section, index) => (
          <View key={section.title} style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.data.map(({ icon, label, screen }) => (
              <TouchableOpacity
                key={label}
                style={styles.optionRow}
                onPress={() => handleNavigate(screen)}
                activeOpacity={0.7}
              >
                <Ionicons name={icon} size={24} color="#2E7D32" />
                <Text style={styles.optionText}>{label}</Text>
                <Ionicons
                  name="chevron-forward"
                  size={22}
                  color="#aaa"
                  style={{ marginLeft: 'auto' }}
                />
              </TouchableOpacity>
            ))}
 
            {index === sections.length - 1 && (
              <>
                <TouchableOpacity
                  onPress={() => handleNavigate('ForgotPass')}
                  style={styles.forgotPasswordButton}
                  activeOpacity={0.7}
                >
                  <Ionicons name="lock-closed-outline" size={20} color="#1B5E20" />
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setModalVisible(true)}
                  style={styles.logoutButton}
                  activeOpacity={0.7}
                >
                  <Ionicons name="log-out-outline" size={22} color="#1B5E20" />
                  <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        ))}

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Ionicons
                name="leaf-outline"
                size={48}
                color="#4CAF50"
                style={{ marginBottom: 12 }}
              />
              <Text style={styles.modalTitle}>Confirm Logout</Text>
              <Text style={styles.modalMessage}>
                Are you sure you want to logout?
              </Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={[styles.modalButtonText, styles.cancelText]}>
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, styles.confirmButton]}
                  onPress={() => {
                    setModalVisible(false);
                    handleLogoutConfirm();
                  }}
                >
                  <Text style={[styles.modalButtonText, styles.confirmText]}>
                    Logout
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#E8F5E9' },
  container: { flex: 1 },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B5E20',
    textAlign: 'center',
    marginVertical: 20,
  },
  profileCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
    elevation: 3,
    backgroundColor: '#fff',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#A5D6A7',
    marginBottom: 12,
  },
  updatePicButton: {
    marginTop: -4,
    marginBottom: 12,
    backgroundColor: '#E0F2F1',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  updatePicText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20',
    marginTop: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#4E944F',
    marginBottom: 8,
  },
  sectionContainer: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 1,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 12,
    color: '#1B5E20',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
    marginLeft: 16,
    color: '#33691E',
    fontWeight: '500',
  },
  forgotPasswordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginBottom: 10,
    backgroundColor: '#F1F8E9',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#AED581',
  },
  forgotPasswordText: {
    fontSize: 16,
    color: '#1B5E20',
    fontWeight: '600',
    marginLeft: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 10,
    backgroundColor: '#E0F2F1',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#43A047',
  },
  logoutText: {
    fontSize: 18,
    color: '#1B5E20',
    fontWeight: '700',
    marginLeft: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#E8F5E9',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B5E20',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 16,
    color: '#33691E',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 6,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#C8E6C9',
  },
  confirmButton: {
    backgroundColor: '#388E3C',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  cancelText: {
    color: '#2E7D32',
  },
  confirmText: {
    color: 'white',
  },
});
