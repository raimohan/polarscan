import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import GlassCard from '../components/GlassCard';
import { saveDocument } from '../utils/storage';

export default function ScanScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReady] = useState(false);
  const cameraRef = useRef(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.02,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const takePicture = async () => {
    if (!cameraRef.current || !cameraReady) {
      Alert.alert('Camera not ready', 'Please wait for camera to initialize');
      return;
    }

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
        base64: false,
      });

      // Process the image (resize and optimize)
      const processedImage = await ImageManipulator.manipulateAsync(
        photo.uri,
        [{ resize: { width: 1200 } }],
        { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
      );

      // Save document
      const savedDoc = await saveDocument(processedImage.uri);
      
      Alert.alert(
        'Success',
        'Document scanned successfully!',
        [
          { text: 'Scan Another', style: 'cancel' },
          { text: 'View Files', onPress: () => navigation.navigate('Files') },
        ]
      );
    } catch (error) {
      console.error('Error taking picture:', error);
      Alert.alert('Error', 'Failed to capture document');
    }
  };

  const pickFromGallery = async () => {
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
        const processedImage = await ImageManipulator.manipulateAsync(
          result.assets[0].uri,
          [{ resize: { width: 1200 } }],
          { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
        );

        await saveDocument(processedImage.uri);
        Alert.alert('Success', 'Document imported successfully');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to import image');
    }
  };

  const clearSession = () => {
    Alert.alert(
      'Clear Session',
      'This will discard any unsaved scans. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  if (!permission) {
    return (
      <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading camera...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (!permission.granted) {
    return (
      <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color="#1d4ed8" />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionText}>
            PolarScan needs access to your camera to scan documents
          </Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <LinearGradient
              colors={['#1d4ed8', '#38bdf8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.permissionGradient}
            >
              <Text style={styles.permissionButtonText}>Grant Permission</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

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
            <Text style={styles.subtitle}>SCANNER ACTIVE</Text>
            <Text style={styles.title}>Position document</Text>
          </View>
          <GlassCard style={styles.chip}>
            <Text style={styles.chipText}>Auto</Text>
          </GlassCard>
        </View>

        <View style={styles.viewfinderContainer}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            onCameraReady={() => setCameraReady(true)}
          >
            <Animated.View style={[styles.scanOverlay, { transform: [{ scale: scaleAnim }] }]} />
          </CameraView>
          {!cameraReady && (
            <View style={styles.cameraLoading}>
              <Text style={styles.cameraLoadingText}>Initializing camera...</Text>
            </View>
          )}
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton} onPress={clearSession} activeOpacity={0.8}>
            <GlassCard style={styles.controlCard}>
              <Ionicons name="trash-outline" size={20} color="#475569" />
              <Text style={styles.controlText}>Clear</Text>
            </GlassCard>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.controlButton, styles.primaryControl]} 
            onPress={takePicture} 
            activeOpacity={0.8}
            disabled={!cameraReady}
          >
            <LinearGradient
              colors={['#1d4ed8', '#38bdf8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryGradient}
            >
              <Ionicons name="radio-button-on-outline" size={24} color="#ffffff" />
              <Text style={styles.primaryControlText}>Capture</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton} onPress={pickFromGallery} activeOpacity={0.8}>
            <GlassCard style={styles.controlCard}>
              <Ionicons name="images-outline" size={20} color="#475569" />
              <Text style={styles.controlText}>Gallery</Text>
            </GlassCard>
          </TouchableOpacity>
        </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'Poppins_500Medium',
    color: '#64748b',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionTitle: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    color: '#0f172a',
    marginTop: 24,
    marginBottom: 12,
  },
  permissionText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
  },
  permissionButton: {
    borderRadius: 999,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 10,
  },
  permissionGradient: {
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  permissionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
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
  chip: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipText: {
    fontSize: 12,
    color: '#1d4ed8',
    fontFamily: 'Poppins_600SemiBold',
  },
  viewfinderContainer: {
    flex: 1,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.03)',
  },
  camera: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanOverlay: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    bottom: 20,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.6)',
    borderRadius: 20,
  },
  cameraLoading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraLoadingText: {
    fontFamily: 'Poppins_500Medium',
    color: '#64748b',
  },
  controls: {
    flexDirection: 'row',
    gap: 12,
  },
  controlButton: {
    flex: 1,
  },
  controlCard: {
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  controlText: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#475569',
  },
  primaryControl: {
    flex: 2,
  },
  primaryGradient: {
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  primaryControlText: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#ffffff',
  },
});
