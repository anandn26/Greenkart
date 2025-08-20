import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { CartContext } from './CartContext.jsx';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function AddToCart({ navigation }) {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState(
    Object.fromEntries(cartItems.map((item) => [item.id, 1]))
  );

  const getTotal = () => {
    return cartItems
      .reduce(
        (sum, item) => sum + parseFloat(item.price) * (quantities[item.id] || 1),
        0
      )
      .toFixed(2);
  };

  const incrementQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decrementQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  const renderItem = ({ item }) => {
    const scale = new Animated.Value(1);
    const onPressIn = () =>
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
    const onPressOut = () =>
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.card}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.cardInfo}>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.price}>₹ {item.price}</Text>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => decrementQty(item.id)} style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{quantities[item.id]}</Text>
              <TouchableOpacity onPress={() => incrementQty(item.id)} style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderHiddenItem = ({ item }) => (
    <TouchableOpacity style={styles.deleteBtn} onPress={() => removeFromCart(item.id)}>
      <Ionicons name="trash" size={24} color="white" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
     
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#1B5E20" />
        </TouchableOpacity>
        <Text style={styles.headerText}>My Garden</Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>🛒 Your Garden is empty!</Text>
          <Text style={styles.emptySubText}>Browse and add your favorite plants 🌿</Text>
        </View>
      ) : (
        <>
          <SwipeListView
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            renderHiddenItem={renderHiddenItem}
            rightOpenValue={-75}
            contentContainerStyle={{ paddingBottom: 170 }}
          />

          {/* Total & Checkout - Simple Transparent Background */}
          <View
            style={[
              styles.totalContainer,
              { backgroundColor: 'rgba(255, 255, 255, 0.7)' },
            ]}
          >
            <Text style={styles.totalLabel}>Subtotal:</Text>
            <Text style={styles.totalAmount}>₹ {getTotal()}</Text>
            <TouchableOpacity style={styles.checkoutButton}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F9F4' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  backButton: {
    backgroundColor: 'white',
    borderRadius: 25,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    elevation: 5,
    shadowColor: '#388E3C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },

  card: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 15,
    padding: 12,
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1B5E20',
  },
  price: {
    fontSize: 14,
    color: '#388E3C',
    marginVertical: 4,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#C8E6C9',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  qty: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginHorizontal: 6,
  },

  deleteBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#388E3C',
    borderRadius: 15,
    height: '90%',
    marginVertical: 8,
    marginRight: 16,
    paddingHorizontal: 15,
  },

  totalContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: 'hidden',
  },
  totalLabel: {
    fontSize: 18,
    color: '#1B5E20',
    fontWeight: '600',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#388E3C',
    marginBottom: 15,
  },
  checkoutButton: {
    backgroundColor: '#43A047',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#555',
    marginTop: 10,
  },
  emptySubText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginTop: 4,
  },
});
