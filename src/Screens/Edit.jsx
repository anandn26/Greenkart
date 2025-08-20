import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';

export default function ProfileUpdate({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [modalSuccess, setModalSuccess] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('userData');
        if (storedData) {
          const { uid } = JSON.parse(storedData);
          const res = await axios.get(`${URL}/users/${uid}.json`);
          if (res.data) {
            setName(res.data.name || '');
            setEmail(res.data.email || '');
            setPhone(res.data.phone || '');
            setAddress(res.data.address || '');
          }
        }
      } catch (error) {
        console.log('Fetch user data error:', error);
        showModal('Failed to load user data', false);
      }
    };
    fetchUserData();
  }, []);

  const validateEmail = (mail) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(mail);
  };

  const showModal = (message, success = true) => {
    setModalMessage(message);
    setModalSuccess(success);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      showModal('Name cannot be empty', false);
      return;
    }
    if (!email.trim() || !validateEmail(email)) {
      showModal('Please enter a valid email', false);
      return;
    }

    setLoading(true);

    try {
      const storedData = await AsyncStorage.getItem('userData');
      if (!storedData) {
        showModal('User not logged in', false);
        setLoading(false);
        return;
      }

      const { uid } = JSON.parse(storedData);

      const updatedUserData = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
      };

      // ✅ Debug - Check what you're sending
      console.log('Sending to Firebase:', updatedUserData);

      // Update in Firebase
      await axios.patch(`${URL}/users/${uid}.json`, updatedUserData);

      // Save to AsyncStorage
      const newUserData = {
        uid,
        ...updatedUserData,
      };
      await AsyncStorage.setItem('userData', JSON.stringify(newUserData));

      // ✅ Debug - confirm save
      const saved = await AsyncStorage.getItem('userData');
      console.log('Updated AsyncStorage:', saved);

      showModal('Profile updated successfully!', true);
    } catch (error) {
      console.log('Update error:', error);
      showModal('Failed to update profile. Try again later.', false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerBarTitle}>Edit Profile</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter full name"
              placeholderTextColor="#a5d6a7"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email"
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#a5d6a7"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              placeholderTextColor="#a5d6a7"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter address"
              multiline
              placeholderTextColor="#a5d6a7"
            />
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>Save</Text>}
          </TouchableOpacity>
        </ScrollView>

        {/* Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
                  <Ionicons
                    name={modalSuccess ? 'checkmark-circle-outline' : 'close-circle-outline'}
                    size={48}
                    color={modalSuccess ? '#4CAF50' : '#D32F2F'}
                    style={{ marginBottom: 12 }}
                  />
                  <Text style={[styles.modalTitle, { color: modalSuccess ? '#1B5E20' : '#D32F2F' }]}>
                    {modalSuccess ? 'Success' : 'Error'}
                  </Text>
                  <Text style={[styles.modalMessage, { color: modalSuccess ? '#33691E' : '#B71C1C' }]}>
                    {modalMessage}
                  </Text>

                  <TouchableOpacity
                    style={[styles.modalButton, modalSuccess ? styles.confirmButton : styles.cancelButton]}
                    onPress={() => {
                      setModalVisible(false);
                      if (modalSuccess) navigation.goBack();
                    }}
                  >
                    <Text style={[styles.modalButtonText, modalSuccess ? styles.confirmText : styles.cancelText]}>
                      {modalSuccess ? 'OK' : 'Close'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#E8F5E9' },

  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#388E3C',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 19,
    borderBottomRightRadius: 19,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },

  backButton: {
    paddingRight: 12,
    paddingVertical: 4,
  },

  headerBarTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },

  container: {
    padding: 16,
    flexGrow: 1,
    justifyContent: 'center',
  },

  formGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#1e5720ff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1B5E20',
    backgroundColor: '#F1F8E9',
  },

  saveButton: {
    backgroundColor: '#388E3C',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },

  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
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
    marginBottom: 8,
  },

  modalMessage: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },

  modalButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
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
