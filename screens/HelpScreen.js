import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';

export default function HelpScreen({ navigation }) {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'How do I scan a document?',
      answer: 'Tap the Scan tab at the bottom, point your camera at the document, and tap the Capture button. The app will automatically detect edges and optimize the image.',
    },
    {
      id: 2,
      question: 'Can I import photos from my gallery?',
      answer: 'Yes! On the Home screen, tap "From Gallery" to import existing photos. You can also use the Gallery button in the Scan screen.',
    },
    {
      id: 3,
      question: 'How do I delete a document?',
      answer: 'Go to the Files tab, find the document you want to delete, and long-press on it. Confirm the deletion in the popup dialog.',
    },
    {
      id: 4,
      question: 'Where are my scans stored?',
      answer: 'All scans are stored securely on your device in the app\'s private storage. They are not uploaded to any cloud service unless you explicitly choose to do so.',
    },
    {
      id: 5,
      question: 'Can I edit my scanned documents?',
      answer: 'Currently, the app focuses on high-quality scanning. Advanced editing features are planned for future updates.',
    },
    {
      id: 6,
      question: 'How do I change my profile photo?',
      answer: 'Go to Profile > Edit Profile, then tap on your avatar to select a new photo from your gallery.',
    },
  ];

  const contactOptions = [
    {
      id: 1,
      icon: 'mail-outline',
      title: 'Email Support',
      description: 'support@polarscan.app',
      action: () => Linking.openURL('mailto:support@polarscan.app'),
    },
    {
      id: 2,
      icon: 'logo-twitter',
      title: 'Twitter',
      description: '@PolarScanApp',
      action: () => Linking.openURL('https://twitter.com/polarscanapp'),
    },
    {
      id: 3,
      icon: 'globe-outline',
      title: 'Website',
      description: 'polarscan.app',
      action: () => Linking.openURL('https://polarscan.app'),
    },
  ];

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#0f172a" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Help & Support</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            {faqs.map((faq) => (
              <GlassCard key={faq.id} style={styles.faqCard}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                >
                  <View style={styles.faqHeader}>
                    <Ionicons
                      name={expandedFAQ === faq.id ? 'chevron-down' : 'chevron-forward'}
                      size={20}
                      color="#1d4ed8"
                    />
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                  </View>
                  {expandedFAQ === faq.id && (
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  )}
                </TouchableOpacity>
              </GlassCard>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Tips</Text>
            
            <GlassCard style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <Ionicons name="bulb-outline" size={24} color="#1d4ed8" />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Good Lighting</Text>
                <Text style={styles.tipDescription}>
                  For best results, scan documents in well-lit areas. Avoid shadows and direct glare.
                </Text>
              </View>
            </GlassCard>

            <GlassCard style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <Ionicons name="hand-left-outline" size={24} color="#1d4ed8" />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Hold Steady</Text>
                <Text style={styles.tipDescription}>
                  Keep your device steady while scanning. The stabilizer will guide you with haptic feedback.
                </Text>
              </View>
            </GlassCard>

            <GlassCard style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <Ionicons name="crop-outline" size={24} color="#1d4ed8" />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Frame the Document</Text>
                <Text style={styles.tipDescription}>
                  Make sure the entire document is visible in the viewfinder for automatic edge detection.
                </Text>
              </View>
            </GlassCard>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Us</Text>
            {contactOptions.map((option) => (
              <TouchableOpacity key={option.id} activeOpacity={0.8} onPress={option.action}>
                <GlassCard style={styles.contactCard}>
                  <Ionicons name={option.icon} size={22} color="#1d4ed8" />
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactTitle}>{option.title}</Text>
                    <Text style={styles.contactDescription}>{option.description}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Need more help? Check our documentation at docs.polarscan.app
            </Text>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#0f172a',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  faqCard: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
  },
  faqAnswer: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    marginTop: 12,
    marginLeft: 32,
    lineHeight: 22,
  },
  tipCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 18,
    marginBottom: 10,
    gap: 16,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    lineHeight: 20,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    gap: 16,
    marginBottom: 10,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  contactDescription: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
  },
  footer: {
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148, 163, 184, 0.2)',
  },
  footerText: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
});
