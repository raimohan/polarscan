import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import GlassCard from '../components/GlassCard';
import { getDocuments, deleteDocument, searchDocuments } from '../utils/storage';

export default function FilesScreen({ navigation }) {
  const [documents, setDocuments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredDocs, setFilteredDocs] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      loadDocuments();
    }, [])
  );

  const loadDocuments = async () => {
    const docs = await getDocuments();
    setDocuments(docs);
    setFilteredDocs(docs);
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = await searchDocuments(query);
      setFilteredDocs(results);
    } else {
      setFilteredDocs(documents);
    }
  };

  const handleDelete = (docId, docName) => {
    Alert.alert(
      'Delete Document',
      `Are you sure you want to delete "${docName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteDocument(docId);
            loadDocuments();
          },
        },
      ]
    );
  };

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>
            {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
          </Text>
          <Text style={styles.statusText}>PolarScan</Text>
        </View>

        <View style={styles.header}>
          <View>
            <Text style={styles.subtitle}>Library</Text>
            <Text style={styles.title}>My Scans</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Scan')}>
            <Ionicons name="add" size={24} color="#1d4ed8" />
          </TouchableOpacity>
        </View>

        <GlassCard style={styles.searchCard} intensity={60}>
          <Ionicons name="search-outline" size={20} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search documents..."
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color="#94a3b8" />
            </TouchableOpacity>
          )}
        </GlassCard>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {filteredDocs.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="document-text-outline" size={64} color="#94a3b8" />
              <Text style={styles.emptyText}>
                {searchQuery ? 'No documents found' : 'No documents yet'}
              </Text>
              <Text style={styles.emptyHint}>
                {searchQuery ? 'Try a different search term' : 'Scan your first document to get started'}
              </Text>
            </View>
          ) : (
            filteredDocs.map((doc) => (
              <TouchableOpacity
                key={doc.id}
                activeOpacity={0.8}
                onLongPress={() => handleDelete(doc.id, doc.name)}
              >
                <GlassCard style={styles.fileCard}>
                  <View style={styles.filePreview}>
                    {doc.uri ? (
                      <Image source={{ uri: doc.uri }} style={styles.thumbnail} />
                    ) : (
                      <Ionicons name="document-text" size={40} color="#1d4ed8" />
                    )}
                  </View>
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName} numberOfLines={1}>
                      {doc.name}
                    </Text>
                    <Text style={styles.fileMeta} numberOfLines={1}>
                      {doc.date} • {doc.size}
                    </Text>
                  </View>
                </GlassCard>
              </TouchableOpacity>
            ))
          )}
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
    paddingBottom: 20,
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
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    width: '100%',
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#64748b',
    marginTop: 16,
  },
  emptyHint: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#94a3b8',
    marginTop: 8,
    textAlign: 'center',
  },
});
