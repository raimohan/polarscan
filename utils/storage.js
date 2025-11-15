import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

const DOCUMENTS_KEY = '@polarscan_documents';
const STATS_KEY = '@polarscan_stats';

// Get documents directory
export const getDocumentsDirectory = () => {
  return `${FileSystem.documentDirectory}scans/`;
};

// Ensure directory exists
export const ensureDirectoryExists = async () => {
  const dir = getDocumentsDirectory();
  const dirInfo = await FileSystem.getInfoAsync(dir);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
};

// Save a new document
export const saveDocument = async (imageUri, metadata = {}) => {
  try {
    await ensureDirectoryExists();
    
    const timestamp = Date.now();
    const filename = `scan_${timestamp}.jpg`;
    const destPath = getDocumentsDirectory() + filename;
    
    // Copy image to documents directory
    await FileSystem.copyAsync({
      from: imageUri,
      to: destPath,
    });
    
    // Get file size
    const fileInfo = await FileSystem.getInfoAsync(destPath);
    const sizeInMB = (fileInfo.size / (1024 * 1024)).toFixed(1);
    
    // Create document object
    const document = {
      id: timestamp.toString(),
      name: metadata.name || `Scan_${new Date(timestamp).toLocaleDateString()}`,
      uri: destPath,
      size: `${sizeInMB} MB`,
      date: new Date(timestamp).toISOString(),
      timestamp,
    };
    
    // Get existing documents
    const documents = await getDocuments();
    
    // Add new document
    documents.unshift(document);
    
    // Save updated list
    await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
    
    // Update stats
    await updateStats();
    
    return document;
  } catch (error) {
    console.error('Error saving document:', error);
    throw error;
  }
};

// Get all documents
export const getDocuments = async () => {
  try {
    const documentsJson = await AsyncStorage.getItem(DOCUMENTS_KEY);
    return documentsJson ? JSON.parse(documentsJson) : [];
  } catch (error) {
    console.error('Error getting documents:', error);
    return [];
  }
};

// Delete a document
export const deleteDocument = async (documentId) => {
  try {
    const documents = await getDocuments();
    const document = documents.find(doc => doc.id === documentId);
    
    if (document) {
      // Delete file
      await FileSystem.deleteAsync(document.uri, { idempotent: true });
      
      // Remove from list
      const updatedDocuments = documents.filter(doc => doc.id !== documentId);
      await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(updatedDocuments));
      
      // Update stats
      await updateStats();
    }
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
};

// Get stats
export const getStats = async () => {
  try {
    const statsJson = await AsyncStorage.getItem(STATS_KEY);
    if (statsJson) {
      return JSON.parse(statsJson);
    }
    
    // Return default stats
    return {
      totalScans: 0,
      totalFolders: 1,
      totalStorage: '0 MB',
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      totalScans: 0,
      totalFolders: 1,
      totalStorage: '0 MB',
    };
  }
};

// Update stats based on current documents
export const updateStats = async () => {
  try {
    const documents = await getDocuments();
    
    // Calculate total storage
    let totalBytes = 0;
    for (const doc of documents) {
      const fileInfo = await FileSystem.getInfoAsync(doc.uri);
      if (fileInfo.exists) {
        totalBytes += fileInfo.size;
      }
    }
    
    const totalMB = (totalBytes / (1024 * 1024)).toFixed(1);
    const totalGB = totalBytes > 1024 * 1024 * 1024 
      ? (totalBytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
      : totalMB + ' MB';
    
    const stats = {
      totalScans: documents.length,
      totalFolders: Math.max(1, Math.ceil(documents.length / 10)), // 1 folder per 10 scans
      totalStorage: totalGB,
    };
    
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));
    return stats;
  } catch (error) {
    console.error('Error updating stats:', error);
  }
};

// Get recent documents (last 5)
export const getRecentDocuments = async () => {
  const documents = await getDocuments();
  return documents.slice(0, 5);
};

// Search documents
export const searchDocuments = async (query) => {
  const documents = await getDocuments();
  if (!query) return documents;
  
  return documents.filter(doc => 
    doc.name.toLowerCase().includes(query.toLowerCase())
  );
};

// Format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
