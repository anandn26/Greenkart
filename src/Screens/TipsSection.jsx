import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  Dimensions,
  Alert,
} from 'react-native';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');
const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com/Plantstips.json';

const PlantTipsScreen = ({ navigation }) => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const response = await axios.get(URL);
        if (response.data) {
          const tipsArray = Object.keys(response.data).map(key => ({
            id: key,
            ...response.data[key],
          }));
          setTips(tipsArray);
        } else {
          Alert.alert('No data found', 'Check your Firebase path or rules.');
        }
      } catch (error) {
        console.error('Error fetching tips:', error);
        Alert.alert('Error', 'Could not fetch tips from database.');
      } finally {
        setLoading(false);
      }
    };

    fetchTips();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
      <Text style={styles.text}>{item.text}</Text>
      {item.video && (
        <TouchableOpacity
          onPress={() => Linking.openURL(item.video)}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Watch Video ▶</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Card Header */}
      <View style={styles.topCard}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrowContainer}>
          <View style={styles.arrowCircle}>
            <Ionicons name="arrow-back" size={24} color="#2e7d32" />
          </View>
        </TouchableOpacity>
        <Text style={styles.topCardText}>Plant Tips</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={tips}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 16 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f4ea',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#1b5e20',
    marginBottom: 12,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#4caf50',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  /* ===== Top Card Header Styles ===== */
  topCard: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
    shadowColor: '#2e7d32',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    marginBottom: 16,
  },
  arrowContainer: {
    marginRight: 8,
  },
  arrowCircle: {
    backgroundColor: 'white',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#2e7d32',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  topCardText: {
    flex: 1,
    textAlign: 'center',
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default PlantTipsScreen;
