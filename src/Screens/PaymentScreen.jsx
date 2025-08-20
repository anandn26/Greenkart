import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';

const PaymentScreen = ({ navigation, route }) => {
  const { plant } = route.params;

  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayNow = async () => {
    // Trim inputs to avoid whitespace issues
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress1 = address1.trim();
    const trimmedCity = city.trim();
    const trimmedState = state.trim();
    const trimmedZip = zip.trim();

    if (
      !trimmedName ||
      !trimmedPhone ||
      !trimmedAddress1 ||
      !trimmedCity ||
      !trimmedState ||
      !trimmedZip
    ) {
      alert('Please fill all required fields');
      return;
    }

    if (trimmedPhone.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }

    try {
      setIsLoading(true);

      // Get plants stored locally in AsyncStorage
      const storedPlants = await AsyncStorage.getItem('userPlants');
      const userPlants = storedPlants ? JSON.parse(storedPlants) : [];

      // Prepare new plant object to add to AsyncStorage
      const newPlant = {
        id: plant.id,
        name: plant.name,
        price: plant.price,
        lastWatered: new Date().toISOString(),
        intervalDays: 4,
      };

      // Filter out duplicate plants (if any), then add the new one
      const filteredPlants = userPlants.filter(p => p.id !== newPlant.id);
      filteredPlants.push(newPlant);

      // Save updated plant list to AsyncStorage
      await AsyncStorage.setItem('userPlants', JSON.stringify(filteredPlants));

      // Get logged-in user UID from AsyncStorage
      const userDataString = await AsyncStorage.getItem('userData');
      if (!userDataString) {
        alert('User not logged in!');
        setIsLoading(false);
        return;
      }

      const userData = JSON.parse(userDataString);
      const uid = userData.uid;

      if (!uid) {
        alert('User ID not found!');
        setIsLoading(false);
        return;
      }

      // Prepare order data object
      const orderData = {
        plantId: plant.id,
        plantName: plant.name,
        price: plant.price,
        quantity: route.params.quantity || 1,
        orderDate: new Date().toISOString(),
        shippingAddress: {
          name: trimmedName,
          phone: trimmedPhone,
          address1: trimmedAddress1,
          address2: address2.trim(),
          city: trimmedCity,
          state: trimmedState,
          zip: trimmedZip,
        },
        paymentMethod,
        status: 'pending',
      };

      // Post order to Firebase Realtime Database
      await axios.post(`${URL}/users/${uid}/orders.json`, orderData);

      setIsLoading(false);

      // Navigate to MyOrders screen (replace stack so user can't go back here)
      navigation.replace('MyOrders');
    } catch (error) {
      setIsLoading(false);
      console.error('Error saving order:', error);
      alert('Something went wrong! Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      style={styles.wrapper}
    >
      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#2e7d32" />
          </TouchableOpacity>
          <Text style={styles.header}>Payment & Address</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Address Section */}
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <View style={styles.addressBox}>
          <TextInput
            style={styles.input}
            placeholder="Full Name *"
            placeholderTextColor="#557755"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number *"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            placeholderTextColor="#557755"
          />
          <TextInput
            style={styles.input}
            placeholder="Address Line 1 *"
            value={address1}
            onChangeText={setAddress1}
            placeholderTextColor="#557755"
          />
          <TextInput
            style={styles.input}
            placeholder="Address Line 2"
            value={address2}
            onChangeText={setAddress2}
            placeholderTextColor="#557755"
          />
          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="City *"
              value={city}
              onChangeText={setCity}
              placeholderTextColor="#557755"
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="State *"
              value={state}
              onChangeText={setState}
              placeholderTextColor="#557755"
            />
          </View>
          <TextInput
            style={styles.input}
            placeholder="ZIP Code *"
            keyboardType="numeric"
            value={zip}
            onChangeText={setZip}
            placeholderTextColor="#557755"
          />
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <View style={styles.paymentRow}>
          {['card', 'upi', 'cod'].map((method) => (
            <TouchableOpacity
              key={method}
              style={[
                styles.paymentOption,
                paymentMethod === method && styles.paymentOptionSelected,
              ]}
              onPress={() => setPaymentMethod(method)}
            >
              <Text
                style={[
                  styles.paymentOptionText,
                  paymentMethod === method && styles.paymentOptionTextSelected,
                ]}
              >
                {method === 'card'
                  ? 'Card'
                  : method === 'upi'
                    ? 'UPI'
                    : 'COD'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {paymentMethod === 'card' && (
          <>
            <TextInput
              style={styles.input}
              placeholder="Card Number"
              keyboardType="numeric"
              maxLength={16}
              placeholderTextColor="#557755"
            />
            <View style={styles.row}>
              <TextInput
                style={[styles.input, styles.halfInput]}
                placeholder="MM/YY"
                maxLength={5}
                placeholderTextColor="#557755"
              />
              <TextInput
                style={[styles.input, styles.halfInput]}
                placeholder="CVV"
                secureTextEntry
                keyboardType="numeric"
                maxLength={3}
                placeholderTextColor="#557755"
              />
            </View>
          </>
        )}

        {paymentMethod === 'upi' && (
          <TextInput
            style={styles.input}
            placeholder="Enter UPI ID"
            placeholderTextColor="#557755"
          />
        )}

        {/* Summary */}
        <View style={styles.orderSummary}>
          <Text style={styles.summaryText}>Plant: {plant.name}</Text>
          <Text style={styles.summaryText}>Price: ₹{plant.price}</Text>
        </View>

        <TouchableOpacity
          style={[styles.payButton, isLoading && { opacity: 0.7 }]}
          onPress={handlePayNow}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.payButtonText}>Place Now</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#e8f5e9',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    justifyContent: 'space-between',
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2e7d32',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#388e3c',
    marginTop: 25,
    marginBottom: 10,
  },
  addressBox: {
    backgroundColor: '#d0f0c0',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#2e7d32',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  paymentOption: {
    flex: 1,
    backgroundColor: '#c8e6c9',
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  paymentOptionSelected: {
    backgroundColor: '#4caf50',
    borderColor: '#2e7d32',
  },
  paymentOptionText: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: '600',
  },
  paymentOptionTextSelected: {
    color: '#fff',
  },
  orderSummary: {
    backgroundColor: '#dcedc8',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#33691e',
  },
  payButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#1b5e20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default PaymentScreen;
