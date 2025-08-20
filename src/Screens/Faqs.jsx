import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const faqData = [
  {
    question: 'How can I place an order?',
    answer:
      'To place an order, browse plants on our app, add them to your cart, and complete the checkout process with your payment details.',
  },
  {
    question: 'What are the delivery charges?',
    answer:
      'Delivery charges depend on your location and order size. Free delivery is available on orders above ₹500.',
  },
  {
    question: 'Can I return a damaged plant?',
    answer:
      'Yes, you can return damaged plants within 48 hours of delivery by contacting our support team.',
  },
  {
    question: 'How do I track my order?',
    answer:
      'You can track your order status in the "My Orders" section of the app.',
  },
  {
    question: 'Do you provide gardening tips?',
    answer:
      'Yes! Our app includes a blog and tips section to help you care for your plants.',
  },
  {
    question: 'Can I cancel my order?',
    answer:
      'Orders can be cancelled within 1 hour of placing them. Please contact support as soon as possible.',
  },
];

export default function FAQScreen({ navigation }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Green Card */}
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#2E7D32" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Find answers to common queries about our services.
        </Text>
      </View>

      {/* FAQ List */}
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {faqData.map((item, index) => (
          <View key={index} style={styles.faqItem}>
            <TouchableOpacity
              onPress={() => toggleExpand(index)}
              activeOpacity={0.7}
              style={styles.questionRow}
            >
              <Text style={styles.questionText}>{item.question}</Text>
              <Ionicons
                name={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                size={24}
                color="#2E7D32"
              />
            </TouchableOpacity>

            {expandedIndex === index && (
              <View style={styles.answerContainer}>
                <Text style={styles.answerText}>{item.answer}</Text>
              </View>
            )}
          </View>
        ))}

        {/* Extra Section at Bottom */}
        <View style={styles.extraSection}>
          <Ionicons name="help-circle-outline" size={40} color="#2E7D32" />
          <Text style={styles.extraTitle}>Still have questions?</Text>
          <Text style={styles.extraText}>
            <Text style={{ fontWeight: '500' }}>
              Our support team is happy to help you anytime.
            </Text>
          </Text>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => navigation.navigate('ContactUs')}
          >
            <Text style={styles.contactButtonText}>Contact Support</Text>
          </TouchableOpacity>

          {/* Stay Connected Text */}
          <Text style={styles.stayConnectedText}>Stay connected with us</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#E8F5E9' },

  headerCard: {
    backgroundColor: '#4CAF50',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    height: 40,
    width: 40,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#f1f8e9',
    marginTop: 5,
  },

  container: {
    padding: 16,
    paddingBottom: 40,
  },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 1,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 16,
    color: '#33691E',
    fontWeight: '600',
    flex: 1,
    paddingRight: 8,
  },
  answerContainer: {
    marginTop: 10,
  },
  answerText: {
    fontSize: 14,
    color: '#4E944F',
    lineHeight: 20,
  },

  extraSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#C8E6C9',
    borderRadius: 15,
    alignItems: 'center',
  },
  extraTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
    marginTop: 10,
  },
  extraText: {
    fontSize: 17,
    color: '#4E944F',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 15,
    fontWeight:500,
  },

  contactButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  stayConnectedText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2E7D32',
    marginTop: 20,
    textAlign: 'center',
  },
});
