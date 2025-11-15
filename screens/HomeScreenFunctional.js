import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import GlassCard from '../components/GlassCard';
import { getStats, getRecentDocuments, saveDocument, formatDate } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [stats, setStats] = useState({ totalScans: 0, totalFolders: 1, totalStorage: '0 MB' });
  const [recentDocs, setRecentDocs] = useState([]);
  const progressAnim = useRef(new Animated.Value(0)).current;

  // Load data when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 72,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  const loadData = async () => {
    const statsData = await getStats();
    const recentData = await getRecentDocuments();
    setStats(statsData);
    setRecentDocs(recentData);
  };

  const handleQuickScan = () => {
    navigation.navigate('Scan');
  };

  const handleFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant permission to access photos');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        const savedDoc = await saveDocument(result.assets[0].uri);
        Alert.alert('Success', 'Document imported successfully');
        loadData();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to import image');
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.statusBar}>
            <Text style={styles.statusText}>
              {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
            </Text>
            <Text style={styles.statusText}>PolarScan</Text>
          </View>

          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Dashboard</Text>
              <Text style={styles.description}>Ready to scan documents</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <GlassCard style={styles.statBox}>
              <Text style={styles.statValue}>{stats.totalScans}</Text>
              <Text style={styles.statLabel}>Scans</Text>
            </GlassCard>
            <GlassCard style={styles.statBox}>
              <Text style={styles.statValue}>{stats.totalFolders}</Text>
              <Text style={styles.statLabel}>Folders</Text>
            </GlassCard>
            <GlassCard style={styles.statBox}>
              <Text style={styles.statValue}>{stats.totalStorage}</Text>
              <Text style={styles.statLabel}>Storage</Text>
            </GlassCard>
          </View>

          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard} onPress={handleQuickScan} activeOpacity={0.8}>
              <GlassCard style={styles.actionCardInner}>
                <View style={styles.actionIcon}>
                  <Ionicons name="radio-button-on-outline" size={24} color="#1d4ed8" />
                </View>
                <Text style={styles.actionTitle}>Quick Scan</Text>
                <Text style={styles.actionDescription}>Capture a new document</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <GlassCard style={styles.actionCardInner}>
                <View style={styles.actionIcon}>
                  <Ionicons name="flash" size={24} color="#1d4ed8" />
                </View>
                <Text style={styles.actionTitle}>Batch Scan</Text>
                <Text style={styles.actionDescription}>Multiple pages at once</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={handleFromGallery} activeOpacity={0.8}>
              <GlassCard style={styles.actionCardInner}>
                <View style={styles.actionIcon}>
                  <Ionicons name="images-outline" size={24} color="#1d4ed8" />
                </View>
                <Text style={styles.actionTitle}>From Gallery</Text>
                <Text style={styles.actionDescription}>Import existing photos</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <GlassCard style={styles.actionCardInner}>
                <View style={styles.actionIcon}>
                  <Ionicons name="cloud-download-outline" size={24} color="#1d4ed8" />
                </View>
                <Text style={styles.actionTitle}>Export All</Text>
                <Text style={styles.actionDescription}>Download as PDF/ZIP</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>

          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>RECENT DOCUMENTS</Text>
            <View style={styles.recentDocs}>
              {recentDocs.length === 0 ? (
                <GlassCard style={styles.emptyState}>
                  <Ionicons name="document-text-outline" size={40} color="#94a3b8" />
                  <Text style={styles.emptyText}>No documents yet</Text>
                  <Text style={styles.emptyHint}>Scan your first document to get started</Text>
                </GlassCard>
              ) : (
                recentDocs.map((doc, index) => (
                  <TouchableOpacity key={doc.id} activeOpacity={0.8}>
                    <GlassCard style={[styles.docItem, { animationDelay: `${index * 0.1}s` }]}>
                      <View style={styles.docIcon}>
                        <Ionicons name="document-text" size={24} color="#1d4ed8" />
                      </View>
                      <View style={styles.docInfo}>
                        <Text style={styles.docName}>{doc.name}</Text>
                        <Text style={styles.docMeta}>
                          {formatDate(doc.date)} • {doc.size}
                        </Text>
                      </View>
                    </GlassCard>
                  </TouchableOpacity>
                ))
              )}
            </View>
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
    paddingBottom: 100,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 12,
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontFamily: 'Poppins_600SemiBold',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    color: '#1d4ed8',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: 'Poppins_600SemiBold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    width: '48%',
  },
  actionCardInner: {
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
  },
  actionDescription: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    lineHeight: 16,
  },
  recentSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  recentDocs: {
    gap: 12,
  },
  docItem: {
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  docIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  docInfo: {
    flex: 1,
  },
  docName: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  docMeta: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#94a3b8',
  },
  emptyState: {
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#64748b',
    marginTop: 12,
  },
  emptyHint: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#94a3b8',
    marginTop: 4,
  },
});
