import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

export default function ContactUsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Top Green Header */}
        <View style={styles.topCard}>
          <View style={styles.topLeft}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.arrowButton}
            >
              <Ionicons name="arrow-back" size={22} color="#16a34a" />
            </TouchableOpacity>
            <Text style={styles.topCardTitle}>Contact Us</Text>
          </View>
        </View>

        {/* About Us Card */}
        <View style={styles.infoCard}>
          <Text style={styles.aboutTitle}>About Us</Text>
          <Text style={styles.aboutText}>
            GreenKart is your Online Platform to nursery for healthy, beautiful
            plants. We provide a wide range of Plants in different Categories
            such as indoor, outdoor, flowering, and medicinal plants. Our
            mission is to bring greenery into your home and promote a more
            eco-friendly lifestyle.
          </Text>
        </View>

        {/* Contact Us Card */}
        <View style={styles.infoCard}>
          <Text style={styles.aboutTitle}>Contact Us</Text>
          <View style={styles.contactRow}>
            <Ionicons name="call" size={20} color="#16a34a" />
            <Text style={styles.contactText}> 022552-989787</Text>
          </View>
          <View style={styles.contactRow}>
            <Ionicons name="mail" size={20} color="#16a34a" />
            <Text style={styles.contactText}> greenkart@gmail.com</Text>
          </View>
          <View style={styles.contactRow}>
            <Ionicons name="location" size={20} color="#16a34a" />
            <Text style={styles.contactText}> Nashik, India</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}> By Team Jarvis</Text>
        </View>
          <View style={styles.footer}>
          <Text style={styles.footerText2}>AlWAYS AVAILABLE  FOR YOUR GREEN GARDEN</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  topCard: {
    backgroundColor: '#4CAF50',
    padding: 25,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowButton: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 5,
  },
  topCardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  infoCard: {
    backgroundColor: '#e0f2e9',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 16,
    color: '#065f46',
    lineHeight: 22,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  contactText: {
    fontSize: 16,
    color: '#065f46',
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  footerText2: {
    fontSize: 17,
    color: '#4CAF50',
    fontWeight: '600',
 marginBottom: 30,
  
 paddingBottom:1,
  },
});
