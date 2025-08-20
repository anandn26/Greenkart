import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Linking,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import RNFS from 'react-native-fs';
import {PLANT_API_KEY} from '@env';

const ScanScreen = () => {
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [plantInfo, setPlantInfo] = useState(null);

  useEffect(() => {
    openCamera();
  }, []);

  const openCamera = () => {
    launchCamera({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel && !response.errorCode) {
        setPhoto(response.assets[0]);
        setPlantInfo(null);
      }
    });
  };

  const sendPhoto = async () => {
    if (!photo) return;
    setLoading(true);
    try {
      const base64 = await RNFS.readFile(photo.uri, 'base64');
      const res = await fetch('https://api.plant.id/v2/identify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Api-Key': PLANT_API_KEY,
        },
        body: JSON.stringify({
          images: [`data:image/jpeg;base64,${base64}`],
          modifiers: ['crops_fast', 'similar_images'],
          plant_language: 'en',
          plant_details: ['common_names', 'wiki_description', 'url'],
        }),
      });

      const data = await res.json();
      const plant = data?.suggestions?.[0];
      if (plant) setPlantInfo(plant);
      else
        setPlantInfo({
          plant_name: 'Unknown',
          wiki_description: { value: 'No info found' },
        });
    } catch (error) {
      setPlantInfo({
        plant_name: 'Error',
        wiki_description: { value: error.message },
      });
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>🌿 Plant Identifier</Text>

      {photo && <Image source={{ uri: photo.uri }} style={styles.photo} />}

      <View style={styles.buttonRow}>
        {photo && (
          <>
            <TouchableOpacity style={styles.button} onPress={sendPhoto}>
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Send</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.retakeButton]}
              onPress={openCamera}
            >
              <Text style={styles.buttonText}>Retake</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {!photo && <Text style={styles.loadingText}>Opening camera...</Text>}

      {plantInfo && (
        <View style={styles.resultCard}>
          <Text style={styles.plantName}>🌱 {plantInfo.plant_name}</Text>
          {plantInfo.common_names?.length > 0 && (
            <Text style={styles.commonNames}>
              Also known as: {plantInfo.common_names.join(', ')}
            </Text>
          )}
          <Text style={styles.description}>
            {plantInfo.wiki_description?.value || 'No description available'}
          </Text>
          {plantInfo.url && (
            <Text
              style={styles.link}
              onPress={() => Linking.openURL(plantInfo.url)}
            >
              🔗 More Info
            </Text>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f5f7f6',
    flexGrow: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2e7d32',
    marginBottom: 20,
  },
  photo: {
    width: 320,
    height: 320,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#81c784',
    marginBottom: 20,
    backgroundColor: '#e0f2f1',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#4caf50',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 12,
    elevation: 3,
  },
  retakeButton: {
    backgroundColor: '#81c784',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingText: {
    fontSize: 18,
    color: '#555',
    marginTop: 40,
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 5,
  },
  plantName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 8,
  },
  commonNames: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#388e3c',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#4caf50',
    lineHeight: 22,
  },
  link: {
    marginTop: 14,
    fontSize: 16,
    color: '#1e88e5',
    textDecorationLine: 'underline',
  },
});

export default ScanScreen;
