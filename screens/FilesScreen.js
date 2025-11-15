import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';

const documents = [
  { id: 1, name: 'Invoice_094', date: 'Today', size: '2.4 MB' },
  { id: 2, name: 'Receipt_Mar', date: 'Yesterday', size: '1.8 MB' },
  { id: 3, name: 'Contract_v2', date: 'Mar 12', size: '3.2 MB' },
  { id: 4, name: 'Notes_2024', date: 'Mar 10', size: '980 KB' },
  { id: 5, name: 'Report_Q1', date: 'Mar 08', size: '5.1 MB' },
  { id: 6, name: 'ID_Scan', date: 'Mar 05', size: '1.2 MB' },
];

export default function FilesScreen() {
  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>09:41</Text>
          <Text style={styles.statusText}>PolarScan</Text>
        </View>

        <View style={styles.header}>
          <View>
            <Text style={styles.subtitle}>Library</Text>
            <Text style={styles.title}>My Scans</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8}>
            <Ionicons name="add" size={24} color="#1d4ed8" />
          </TouchableOpacity>
        </View>

        <GlassCard style={styles.searchCard} intensity={60}>
          <Ionicons name="search-outline" size={20} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search documents..."
            placeholderTextColor="#94a3b8"
          />
        </GlassCard>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {documents.map((doc) => (
            <TouchableOpacity key={doc.id} activeOpacity={0.8}>
              <GlassCard style={styles.fileCard}>
                <View style={styles.filePreview}>
                  <Ionicons name="document-text" size={40} color="#1d4ed8" />
                </View>
                <View style={styles.fileInfo}>
                  <Text style={styles.fileName}>{doc.name}</Text>
                  <Text style={styles.fileMeta}>
                    {doc.date}, {doc.size}
                  </Text>
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 11,
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontFamily: 'Poppins_600SemiBold',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    color: '#0f172a',
    marginTop: 4,
  },
  searchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#0f172a',
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  fileCard: {
    width: '48%',
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  filePreview: {
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileInfo: {
    gap: 4,
  },
  fileName: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
  },
  fileMeta: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#94a3b8',
  },
});
