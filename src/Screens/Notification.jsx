import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Notification = ({ navigation }) => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadPlants = async () => {
    try {
      setLoading(true);
      const storedPlants = await AsyncStorage.getItem('userPlants');
      const plantsData = storedPlants ? JSON.parse(storedPlants) : [];
      setPlants(plantsData);
    } catch (error) {
      console.error('Failed to load plants:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlants();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPlants();
    setRefreshing(false);
  };
 
  const scaleValue = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.8,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const renderPlant = ({ item }) => {
    const lastWatered = item.lastWatered ? new Date(item.lastWatered) : new Date();
    const intervalDays = item.intervalDays || 4;
    const nextWateringDate = new Date(lastWatered);
    nextWateringDate.setDate(nextWateringDate.getDate() + intervalDays);

    const today = new Date();
    const diffTime = nextWateringDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return (
      <View style={styles.card}>
        <Text style={styles.plantName}>{item.name}</Text>
        <Text style={styles.reminderText}>Last watered: {lastWatered.toDateString()}</Text>
        <Text style={[styles.reminderText, diffDays <= 0 && styles.todayText]}>
          Next watering in: {diffDays > 0 ? `${diffDays} day(s)` : 'Today! 🌿'}
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2e7d32" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
       
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('BottomTabs', { screen: 'Home' })}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
        >
          <Animated.View style={[styles.arrowButton, { transform: [{ scale: scaleValue }] }]}>
            <Ionicons name="arrow-back" size={24} color="#27980aff" />
          </Animated.View>
        </TouchableOpacity>

        {/* Title + Dynamic Count */}
        <Text style={styles.title}>
          Watering Reminders ({plants.length})
        </Text>

        <View style={{ width: 40 }} />  
      </View>

      <FlatList
        data={plants}
        keyExtractor={(item) => item.id}
        renderItem={renderPlant}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2e7d32']} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No plant reminders found.</Text>
          </View>
        }
        contentContainerStyle={plants.length === 0 && styles.emptyContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8f5e9' },
  header: {
    flexDirection: 'row',
    padding: 35,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 30,
    borderBottomEndRadius:50,
    elevation: 6,
    shadowColor: '#1b5e20',
    shadowOpacity: 0.5,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  arrowButton:   {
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
  title: {
    color: 'white',
    fontWeight: '700',
    fontSize: 22,
  },
  card: {
    backgroundColor: '#c5e1a5',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#33691e',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  plantName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1b5e20',
    marginBottom: 8,
  },
  reminderText: {
    fontSize: 17,
    color: '#33691e',
  },
  todayText: {
    color: '#d84315',
    fontWeight: '700',
    marginTop: 4,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    color: '#7b7b7b',
  },
});

export default Notification;
