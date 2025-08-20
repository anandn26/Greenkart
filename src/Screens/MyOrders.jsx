import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';

const MyOrders = ({ navigation }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userDataString = await AsyncStorage.getItem('userData');
        if (!userDataString) {
          navigation.goBack();
          return;
        }
        const userData = JSON.parse(userDataString);
        const uid = userData.uid;
        if (!uid) {
          navigation.goBack();
          return;
        }

        const response = await axios.get(`${URL}/users/${uid}/orders.json`);
        if (response.data) {
          const fetchedOrders = Object.entries(response.data).map(([key, val]) => ({
            id: key,
            ...val,
          }));
          setOrders(fetchedOrders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const cancelOrder = async (orderId) => {
    const updatedOrders = orders.map(o => {
      if (o.id === orderId) o.status = 'Cancelled';
      return o;
    });
    setOrders(updatedOrders);

    try {
      const userDataString = await AsyncStorage.getItem('userData');
      const uid = JSON.parse(userDataString).uid;
      await axios.patch(`${URL}/users/${uid}/orders/${orderId}.json`, { status: 'Cancelled' });
    } catch (err) {
      console.error(err);
    }
  };

  const renderTracker = (status) => {
    const stages = ['Ordered', 'Shipped', 'Delivered'];
    return (
      <View style={styles.trackerContainer}>
        {stages.map((stage, index) => {
          let active = false;
          if (status.toLowerCase() === 'cancelled') active = false;
          else if (status.toLowerCase() === 'delivered') active = true;
          else if (status.toLowerCase() === 'shipped') active = index < 2;
          else if (status.toLowerCase() === 'ordered') active = index === 0;

          return (
            <View key={index} style={styles.stageContainer}>
              <View style={[styles.circle, active && styles.circleActive]} />
              {index < stages.length - 1 && <View style={[styles.line, active && styles.lineActive]} />}
              <Text style={styles.stageText}>{stage}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderOrderItem = ({ item }) => {
    let displayStatus = item.status;
    if (item.orderDate && displayStatus !== 'Cancelled') {
      const orderTime = new Date(item.orderDate).getTime();
      const now = new Date().getTime();
      const diffMinutes = (now - orderTime) / (1000 * 60);
      if (diffMinutes <= 5) displayStatus = 'Delivered';
    }

    return (
      <View style={styles.orderCard}>
        {item.image && <Image source={{ uri: item.image }} style={styles.plantImage} />}
        <Text style={styles.plantName}>{item.plantName}</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>₹{item.price}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Quantity:</Text>
          <Text style={styles.value}>{item.quantity}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Order Date:</Text>
          <Text style={styles.value}>{new Date(item.orderDate).toLocaleDateString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Payment Method:</Text>
          <Text style={styles.value}>{item.paymentMethod.toUpperCase()}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text
            style={[
              styles.value,
              displayStatus.toLowerCase() === 'delivered'
                ? styles.delivered
                : displayStatus.toLowerCase() === 'cancelled'
                ? styles.cancelled
                : styles.pending,
            ]}
          >
            {displayStatus}
          </Text>
        </View>

        {renderTracker(displayStatus)}

        {displayStatus !== 'Cancelled' && (
          <TouchableOpacity style={styles.cancelBtn} onPress={() => cancelOrder(item.id)}>
            <Text style={styles.cancelText}>Cancel Order</Text>
          </TouchableOpacity>
        )}

        <View style={styles.address}>
          <Text style={styles.addressTitle}>Shipping Address</Text>
          <Text style={styles.addressText}>{item.shippingAddress.name}</Text>
          <Text style={styles.addressText}>
            {item.shippingAddress.address1} {item.shippingAddress.address2}
          </Text>
          <Text style={styles.addressText}>
            {item.shippingAddress.city}, {item.shippingAddress.state} - {item.shippingAddress.zip}
          </Text>
          <Text style={styles.addressText}>Phone: {item.shippingAddress.phone}</Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e7d32" />
      </View>
    );
  }

  if (orders.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.noOrdersText}>No orders found.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back to Shop</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f4f9f4' }}>
      <View style={styles.topCard}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrowContainer}>
          <View style={styles.arrowCircle}>
            <Text style={styles.arrow}>&larr;</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.topCardText}>My Orders</Text>
      </View>

      <FlatList
        contentContainerStyle={styles.listContainer}
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  noOrdersText: { fontSize: 18, color: '#555', marginBottom: 12 },
  backButton: {
    marginTop: 10,
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 3,
  },
  backButtonText: { color: 'white', fontWeight: '600', fontSize: 16 },
  listContainer: { padding: 20, backgroundColor: '#f4f9f4', paddingBottom: 40 },
  orderCard: { backgroundColor: '#ffffff', borderRadius: 15, padding: 20, marginBottom: 18 },
  plantImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 12 },
  plantName: { fontSize: 22, fontWeight: '700', color: '#2e7d32', marginBottom: 12 },
  row: { flexDirection: 'row', marginBottom: 6 },
  label: { flex: 1, fontWeight: '600', color: '#4caf50' },
  value: { flex: 1, color: '#333' },
  delivered: { color: '#388e3c', fontWeight: '700' },
  cancelled: { color: '#f44336', fontWeight: '700' },
  pending: { color: '#fbc02d', fontWeight: '700' },
  address: { marginTop: 14, borderTopWidth: 1, borderTopColor: '#c8e6c9', paddingTop: 12 },
  addressTitle: { fontWeight: '700', fontSize: 16, color: '#2e7d32', marginBottom: 6 },
  addressText: { fontSize: 14, color: '#555', lineHeight: 20 },
  topCard: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  arrowContainer: { marginRight: 8 },
  arrowCircle: {
    backgroundColor: 'white',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: { fontSize: 22, color: '#2e7d32', fontWeight: 'bold' },
  topCardText: { fontSize: 24, fontWeight: 'bold', color: 'white', letterSpacing: 1 },
  cancelBtn: {
    marginTop: 12,
    backgroundColor: '#2F755B',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  trackerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  stageContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  circle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  circleActive: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  line: { flex: 1, height: 2, backgroundColor: '#ccc' },
  lineActive: { backgroundColor: '#4CAF50' },
  stageText: { fontSize: 12, color: '#555', marginLeft: 4 },
});

export default MyOrders;
