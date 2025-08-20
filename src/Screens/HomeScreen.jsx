import React, { useState, useEffect, useRef, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TextInput,
  ActivityIndicator,
  Animated,
  Modal,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { CartContext } from './CartContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';

// Categories available
const categories = ['indoor', 'outdoor', 'medicinal', 'flowering'];

// Smaller price ranges for filtering
const priceRanges = [
  { label: 'All', min: 0, max: Infinity },
  { label: '₹0 - ₹50', min: 0, max: 50 },
  { label: '₹51 - ₹150', min: 51, max: 150 },
  { label: '₹151 - ₹300', min: 151, max: 300 },
  { label: '₹301 - ₹500', min: 301, max: 500 },
  { label: '₹501+', min: 501, max: Infinity },
];

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('indoor'); // main category filter
  const [searchText, setSearchText] = useState('');
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [cartModalMessage, setCartModalMessage] = useState('');
  const [userName, setUserName] = useState('User');

  // Filter modal states
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [modalSelectedCategory, setModalSelectedCategory] = useState('indoor');
  const [modalSelectedPriceRange, setModalSelectedPriceRange] = useState(priceRanges[0]);

  // Load user name from AsyncStorage
  useEffect(() => {
    const getUserData = async () => {
      try {
        const userDataString = await AsyncStorage.getItem('userData');
        if (userDataString) {
          const userData = JSON.parse(userDataString);
          if (userData.fullName) {
            setUserName(userData.fullName);
          } else if (userData.email) {
            const emailPrefix = userData.email.split('@')[0];
            setUserName(emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1));
          }
        }
      } catch (error) {
        console.log('Error reading user data from AsyncStorage', error);
      }
    };
    getUserData();
  }, []);

  const toggleLike = async (id) => {
    setPlants((prevPlants) => {
      return prevPlants.map((plant) => {
        if (plant.id === id) {
          const newLikedState = !plant.liked;

          AsyncStorage.getItem('wishlist').then((data) => {
            let wishlist = data ? JSON.parse(data) : [];

            if (newLikedState) {
              if (!wishlist.some((p) => p.id === plant.id)) {
                wishlist.push({ ...plant, liked: true });
              }
            } else {
              wishlist = wishlist.filter((p) => p.id !== plant.id);
            }

            AsyncStorage.setItem('wishlist', JSON.stringify(wishlist));
          });

          return { ...plant, liked: newLikedState };
        }
        return plant;
      });
    });
  };

  // Fetch plants based on selectedCategory
  useEffect(() => {
    const fetchPlants = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${URL}/plants/${selectedCategory}.json`);
        const data = await response.json();

        if (data) {
          const loadedPlants = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
            liked: false,
            category: selectedCategory,
          }));
          setPlants(loadedPlants);
        } else {
          setPlants([]);
        }
      } catch (error) {
        console.error('Error fetching plants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, [selectedCategory]);

  // Filter plants
  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase());
    const price = Number(plant.price);
    const inPriceRange = price >= modalSelectedPriceRange.min && price <= modalSelectedPriceRange.max;
    const inCategory = plant.category === modalSelectedCategory;
    return matchesSearch && inPriceRange && inCategory;
  });

  // Plant card component with price badge
  const PlantCard = ({ item }) => {
    const scale = useRef(new Animated.Value(1)).current;

    const onPressIn = () => {
      Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
    };

    const onPressOut = () => {
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
    };

    const handleAddToCart = () => {
      const added = addToCart(item);
      setCartModalMessage(
        added ? `${item.name} added to cart!` : `${item.name} is already in cart!`
      );
      setCartModalVisible(true);
    };

    return (
      <Animated.View style={[styles.plantCard, { transform: [{ scale }] }]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('PlantDetail', { plant: item })}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
        >
          <Image source={{ uri: item.image }} style={styles.plantImage} />

          <View style={styles.plantCardHeader}>
            <Text style={styles.plantName} numberOfLines={1}>{item.name}</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => toggleLike(item.id)}>
              <Ionicons
                name={item.liked ? 'heart' : 'heart-outline'}
                size={24}
                color={item.liked ? '#008000' : '#ccc'}
              />
            </TouchableOpacity>
          </View>

          {/* Price badge */}
          <View style={styles.priceBadge}>
            <Ionicons name="leaf" size={16} color="#4caf50" style={{ marginRight: 6 }} />
            <Text style={styles.price}>₹ {item.price}</Text>
          </View>

          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart} activeOpacity={0.7}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // Cart modal
  const CartModal = () => (
    <Modal
      transparent
      visible={cartModalVisible}
      animationType="fade"
      onRequestClose={() => setCartModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Ionicons name="leaf-outline" size={60} color="#388E3C" />
          <Text style={styles.modalText}>{cartModalMessage}</Text>
          <TouchableOpacity style={styles.modalButton} onPress={() => setCartModalVisible(false)} activeOpacity={0.7}>
            <Text style={styles.modalButtonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Filter modal
  const FilterModal = () => (
    <Modal
      transparent
      visible={filterModalVisible}
      animationType="slide"
      onRequestClose={() => setFilterModalVisible(false)}
    >
      <View style={styles.filterModalOverlay}>
        <View style={styles.filterModalContainer}>
          <Ionicons name="leaf" size={50} color="#4CAF50" style={{ marginBottom: 15 }} />
          <Text style={styles.filterModalTitle}>Filter by Category & Price</Text>

          {/* Categories */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Category</Text>
            <View style={styles.filterOptionsContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.filterOptionButton,
                    modalSelectedCategory === cat && styles.filterOptionSelected,
                  ]}
                  onPress={() => setModalSelectedCategory(cat)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      modalSelectedCategory === cat && styles.filterOptionTextSelected,
                    ]}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price Ranges */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Price Range</Text>
            <View style={styles.filterOptionsContainer}>
              {priceRanges.map((range) => (
                <TouchableOpacity
                  key={range.label}
                  style={[
                    styles.filterOptionButton,
                    modalSelectedPriceRange.label === range.label && styles.filterOptionSelected,
                  ]}
                  onPress={() => setModalSelectedPriceRange(range)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      modalSelectedPriceRange.label === range.label && styles.filterOptionTextSelected,
                    ]}
                  >
                    {range.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterModalButtons}>
            <TouchableOpacity
              style={[styles.filterModalButton, { backgroundColor: '#ccc' }]}
              onPress={() => {
                setModalSelectedCategory(selectedCategory);
                setModalSelectedPriceRange(priceRanges[0]);
                setFilterModalVisible(false);
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterModalButtonText, { color: '#333' }]}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.filterModalButton, { backgroundColor: '#4CAF50' }]}
              onPress={() => {
                setSelectedCategory(modalSelectedCategory);
                setFilterModalVisible(false);
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.filterModalButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <>
      <StatusBar backgroundColor="#4CAF50" barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.topCard}>
            <View style={styles.topLeft}>
              <Text style={styles.topGreeting}>Hello, {userName}!</Text>
              <Text style={styles.topSubText}>Ready for today’s gardening?</Text>
            </View>
            <TouchableOpacity
              style={styles.bellIcon}
              onPress={() => navigation.navigate('Notification')}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications" size={28} color="#fff" />
              <View style={styles.notificationDot}>
                <Text style={styles.notificationCount}>2</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={22} color="#4caf50" style={{ marginLeft: 15 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search plant"
              placeholderTextColor="#81c784"
              value={searchText}
              onChangeText={setSearchText}
              returnKeyType="search"
              clearButtonMode="while-editing"
            />
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setFilterModalVisible(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="options-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>

          <View style={styles.categoryContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryButton, selectedCategory === cat && styles.categoryButtonSelected]}
                onPress={() => {
                  setSelectedCategory(cat);
                  setModalSelectedCategory(cat);
                }}
              >
                <Text style={[styles.categoryButtonText, selectedCategory === cat && styles.categoryButtonTextSelected]}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#388E3C" style={{ marginTop: 30 }} />
          ) : filteredPlants.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No plants found 😕</Text>
            </View>
          ) : (
            <FlatList
              data={filteredPlants}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 90 }}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => <PlantCard item={item} />}
            />
          )}

          <CartModal />
          <FilterModal />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f1f8e9' },
  container: { flex: 1, backgroundColor: '#f1f8e9' },
  topCard: { backgroundColor: '#4CAF50', padding: 35, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  topLeft: {},
  topGreeting: { fontSize: 20, color: 'white', fontWeight: 'bold' },
  topSubText: { fontSize: 14, color: 'white', marginTop: 5 },
  bellIcon: { position: 'relative' },
  notificationDot: { position: 'absolute', top: -5, right: -5, backgroundColor: 'white', borderRadius: 10, paddingHorizontal: 5 },
  notificationCount: { fontSize: 10, color: '#4CAF50', fontWeight: 'bold' },
  searchContainer: { marginTop: 20, marginHorizontal: 15, color: '#f1f8e9', flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', borderRadius: 20, paddingRight: 10, elevation: 4 },
  searchInput: { flex: 1, height: 45, fontSize: 16, paddingHorizontal: 10, color: '#333' },
  filterButton: { padding: 8, backgroundColor: '#4CAF50', borderRadius: 20 },
  categoryContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 },
  categoryButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e8f5e9' },
  categoryButtonSelected: { backgroundColor: '#388E3C' },
  categoryButtonText: { color: '#388E3C', fontWeight: 'bold' },
  categoryButtonTextSelected: { color: '#fff' },
  plantCard: { flex: 1, margin: 10, backgroundColor: '#fff', borderRadius: 15, padding: 10, elevation: 3 },
  plantImage: { width: '100%', height: 120, borderRadius: 10 },
  plantCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  plantName: { fontWeight: 'bold', fontSize: 16, color: '#333', flex: 1 },
  priceBadge: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  price: { color: '#4CAF50', fontSize: 14, fontWeight: 'bold' },
  addToCartButton: { backgroundColor: '#4CAF50', paddingVertical: 6, borderRadius: 10, marginTop: 5 },
  addToCartText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#fff', padding: 25, borderRadius: 20, alignItems: 'center', width: '80%' },
  modalText: { fontSize: 16, textAlign: 'center', marginVertical: 10 },
  modalButton: { backgroundColor: '#4CAF50', paddingHorizontal: 25, paddingVertical: 10, borderRadius: 10, marginTop: 10 },
  modalButtonText: { color: '#fff', fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { fontSize: 18, color: '#777' },
  filterModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  filterModalContainer: { backgroundColor: '#e8f5e9', borderRadius: 20, paddingHorizontal: 25, paddingBottom: 25, paddingTop: 15, width: '90%', alignItems: 'center' },
  filterModalTitle: { fontSize: 20, fontWeight: 'bold', color: '#2e7d32', marginBottom: 15 },
  filterSection: { width: '100%', marginBottom: 15 },
  filterSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32', marginBottom: 8 },
  filterOptionsContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  filterOptionButton: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, backgroundColor: '#c8e6c9', marginRight: 10, marginBottom: 10 },
  filterOptionSelected: { backgroundColor: '#388E3C' },
  filterOptionText: { color: '#2e7d32', fontWeight: 'bold' },
  filterOptionTextSelected: { color: '#fff' },
  filterModalButtons: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 10 },
  filterModalButton: { flex: 1, marginHorizontal: 5, paddingVertical: 12, borderRadius: 25, alignItems: 'center' },
  filterModalButtonText: { fontWeight: 'bold', fontSize: 16 },
});
