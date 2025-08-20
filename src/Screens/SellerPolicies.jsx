import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function SellerPoliciesScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Top Green Card */}
       <View style={styles.topCard}>
  {/* Back Button container fixed size on left */}
  <TouchableOpacity
    style={styles.backButton}
    onPress={() => navigation.goBack()}
    activeOpacity={0.7}
  >
    <Ionicons name="arrow-back" size={24} color="#4CAF50" />
  </TouchableOpacity>

  {/* Title absolutely centered */}
  <Text style={styles.topTitle}>Seller Policies</Text>
</View>

        {/* Policy Cards */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>1. Our Plant Promise</Text>
          <Text style={styles.bullet}>
            • Every plant is nurtured by experts for health and freshness.
          </Text>
          <Text style={styles.bullet}>• We guarantee true-to-description quality.</Text>
          <Text style={styles.bullet}>• 7-day replacement or credit for any natural defect.</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>2. Return & Replacement Policy</Text>
          <Text style={styles.bullet}>
            • Request returns within 7 days of delivery with photo evidence.
          </Text>
          <Text style={styles.bullet}>• Replacement or credit offered for unsaleable plants.</Text>
          <Text style={styles.bullet}>• Discounted or promotional items are final sale.</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>3. Order Availability</Text>
          <Text style={styles.bullet}>• Prices and stock are subject to change without notice.</Text>
          <Text style={styles.bullet}>
            • Items may be canceled or substituted based on availability.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>4. Delivery & Pickup</Text>
          <Text style={styles.bullet}>• Pickup-only model – no home delivery.</Text>
          <Text style={styles.bullet}>• Orders must be collected within 7 days of payment.</Text>
          <Text style={styles.bullet}>
            • Late pickups may lead to restocking or cancellation fees.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>5. Payment Terms</Text>
          <Text style={styles.bullet}>• Full payment upfront or within 30 days (Net‑30).</Text>
          <Text style={styles.bullet}>• Card payments may include a 1–3% surcharge.</Text>
          <Text style={styles.bullet}>• Late payments may result in additional charges.</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>6. Claims & Support</Text>
          <Text style={styles.bullet}>
            • Report delivery issues within 7 days, with supporting photos.
          </Text>
          <Text style={styles.bullet}>• Claims without delivery signatures may be denied.</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>7. Sustainability Commitment</Text>
          <Text style={styles.bullet}>• We reduce chemical use and practice natural pest management.</Text>
          <Text style={styles.bullet}>• Recycled materials are used in packaging and processes.</Text>
          <Text style={styles.bullet}>• You contribute to a greener planet with Green Nursery.</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Green Nursery – Your trusted partner for healthy, sustainable, and beautiful plants.
          </Text>
          <Text style={styles.teamText}>— Team Jarvis</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8F5E9',
  },
  scroll: {
    paddingBottom: 40,
  },
topCard: {
  backgroundColor: '#4CAF50',
  padding: 25,
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
  justifyContent: 'center',
  alignItems: 'center',
  position: 'relative',
},
backButton: {
  position: 'absolute',
  left: 20,
  height: 40,
  width: 40,
  backgroundColor: '#fff',
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center',
},
topTitle: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#fff',
},

  sectionCard: {
    backgroundColor: '#e0f2e9',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#33691E',
    marginBottom: 10,
  },
  bullet: {
    fontSize: 15,
    color: '#2E7D32',
    marginBottom: 6,
    lineHeight: 22,
  },
  footer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#C8E6C9',
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 16,
    color: '#558B2F',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  teamText: {
    fontSize: 16,
    color: '#33691E',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 6,
  },
});
