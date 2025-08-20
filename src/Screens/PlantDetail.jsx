import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
} from 'react-native';
import { CartContext } from './CartContext';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function PlantDetail({ route, navigation }) {
  const { plant } = route.params;
  const { addToCart } = useContext(CartContext);

  const [quantity, setQuantity] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const totalPrice = parseFloat(plant.price) * quantity;

  const handleAddToCart = () => {
    const added = addToCart({ ...plant, quantity });
    setModalMessage(
      added ? `${plant.name} (x${quantity}) added to cart!` : `${plant.name} is already in cart!`
    );
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
        activeOpacity={0.6}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="arrow-back" size={28} color="#1B5E20" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: plant.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.name}>{plant.name}</Text>
        <Text style={styles.price}>₹ {totalPrice.toFixed(2)}</Text>

        <Text style={styles.description}>
          {plant.description || 'No description available.'}
        </Text>

        <View style={styles.buttonsStack}>
          <TouchableOpacity
            style={[styles.fullWidthButton, { backgroundColor: '#388E3C' }]}
            onPress={handleAddToCart}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.fullWidthButton, { backgroundColor: '#388E3C', marginTop: 15 }]}
            onPress={() => navigation.navigate('PaymentScreen', { plant, quantity })}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Buy Now</Text>
          </TouchableOpacity>
        </View>

        {/* Quantity selector below Buy Now */}
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={decrement}
            style={styles.quantityBtn}
            activeOpacity={0.7}
          >
            <Ionicons name="remove-circle-outline" size={28} color="#388E3C" />
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantity}</Text>

          <TouchableOpacity
            onPress={increment}
            style={styles.quantityBtn}
            activeOpacity={0.7}
          >
            <Ionicons name="add-circle-outline" size={28} color="#388E3C" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Custom Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="leaf-outline" size={60} color="#388E3C" />
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8F5E9',
  },
  backButton: {
    position: 'absolute',
    top: 18,
    left: 20,
    zIndex: 1,
    backgroundColor: '#C8E6C9',
    padding: 8,
    borderRadius: 100,
    elevation: 4,
  },
  container: {
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#E8F5E9',
    flexGrow: 1,
  },
  imageWrapper: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  image: {
    width: 250,
    height: 250,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 5,
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  price: {
    fontSize: 22,
    color: '#388E3C',
    marginVertical: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginTop: 15,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  buttonsStack: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  fullWidthButton: {
    width: '100%',
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
  },

  quantityContainer: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityBtn: {
    marginHorizontal: 25,
    borderRadius:50,
  },
  quantityText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2F755B',
    minWidth: 40,
    textAlign: 'center',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 15,
    color: '#2F755B',
    fontWeight: '600',
  },
  modalButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
