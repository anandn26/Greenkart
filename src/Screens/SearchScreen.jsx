import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const URL = 'https://greenkart-24cd1-default-rtdb.firebaseio.com';
const categories = ['indoor', 'outdoor', 'medicinal', 'flowering'];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [allPlants, setAllPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllPlants = async () => {
      try {
        setLoading(true);
        let combinedPlants = [];

        for (const category of categories) {
          const response = await fetch(`${URL}/plants/${category}.json`);
          const data = await response.json();

          if (data) {
            const plantsInCategory = Object.keys(data).map((key) => ({
              id: key,
              ...data[key],
              category,
            }));
            combinedPlants = combinedPlants.concat(plantsInCategory);
          }
        }

        setAllPlants(combinedPlants);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch plant data.');
        console.log('Fetch Error:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPlants();
  }, []);

  const filteredPlants = allPlants.filter((plant) =>
    plant.name &&
    plant.name.toLowerCase().includes(query.toLowerCase())
  );

  const handlePlantPress = (plant) => {
    navigation.navigate('PlantDetail', { plant });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: '#e6f2e6' }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          {/* Top Green Card like HomeScreen */}
          <View style={styles.topCard}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color="#4CAF50" />
            </TouchableOpacity>

            <Text style={styles.topGreeting}>Find Your Green Plants</Text>

            <TouchableOpacity
              style={styles.bellIcon}
              onPress={() => navigation.navigate('Notification')}
              activeOpacity={0.7}
            >
              {/* Empty as before */}
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={22} color="#4caf50" />
            <TextInput
              style={styles.input}
              placeholder="Search for a plant..."
              value={query}
              onChangeText={setQuery}
              placeholderTextColor="#7b8a72"
              autoCorrect={false}
              autoCapitalize="none"
              clearButtonMode="while-editing"
            />
          </View>

          {/* Results */}
          {loading ? (
            <ActivityIndicator size="large" color="#4caf50" style={{ marginTop: 60 }} />
          ) : query.length > 0 && filteredPlants.length > 0 ? (
            <FlatList
              data={filteredPlants}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={styles.listContent}
              columnWrapperStyle={styles.columnWrapper}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.card}
                  activeOpacity={0.8}
                  onPress={() => handlePlantPress(item)}
                >
                  <Image source={{ uri: item.image }} style={styles.image} />
                  <Text style={styles.name}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          ) : query.length > 0 ? (
            <Text style={styles.noResult}>No matching plants found.</Text>
          ) : (
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Start typing to search plants...</Text>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 90, // space for top card
    paddingHorizontal: 20,
    backgroundColor: '#e6f2e6',
  },
  topCard: {
    backgroundColor: '#4CAF50',
    paddingVertical: 25,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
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
  topGreeting: {
    fontSize: 24,      // increased font size
    color: 'white',
    fontWeight: 'bold',
  },
  bellIcon: {
    position: 'relative',
    marginLeft: 'auto',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    borderRadius: 18,
    elevation: 6,
    shadowColor: '#4caf50',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    height: 55,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#2e7d32',
    marginLeft: 12,
  },
  listContent: {
    marginTop: 30,
    paddingBottom: 50,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '48%',
    borderRadius: 18,
    elevation: 5,
    shadowColor: '#388e3c',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 24,
    padding: 12,
    alignItems: 'center',
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  name: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '700',
    color: '#2e7d32',
    textAlign: 'center',
  },
  noResult: {
    marginTop: 60,
    textAlign: 'center',
    fontSize: 18,
    fontStyle: 'italic',
    color: '#7b8a72',
  },
  welcomeContainer: {
    marginTop: 60,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    color: '#4caf50',
    fontStyle: 'italic',
    margin: 40,
  },
});

export default SearchScreen;
