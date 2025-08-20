// src/Screens/PlantList.jsx

import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { getDatabase, ref, onValue } from 'firebase/database';

const PlantList = ({ route, navigation }) => {
  const { categoryId } = route.params;
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    const db = getDatabase();
    const plantRef = ref(db, categoryId); // e.g. 'indoor', 'outdoor'

    onValue(plantRef, snapshot => {
      const data = snapshot.val();
      if (data) {
        const plantArray = Object.keys(data).map(key => ({
          id: key,
          ...data[key],
        }));
        setPlants(plantArray);
      } else {
        setPlants([]);
      }
    });
  }, [categoryId]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('PlantDetail', { plant: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>₹{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {plants.length === 0 ? (
        <Text style={styles.noPlant}>There is no plant in this category.</Text>
      ) : (
        <FlatList
          data={plants}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f0fdf4' },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    elevation: 4,
  },
  image: { width: 100, height: 100, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: 'bold', marginTop: 8 },
  price: { fontSize: 14, color: '#166534', marginTop: 4 },
  noPlant: { textAlign: 'center', marginTop: 30, fontSize: 16, color: 'gray' },
});

export default PlantList;
``