import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';

export default function ScanScreen() {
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

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>09:41</Text>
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

        <GlassCard style={styles.viewfinder} intensity={30}>
          <Animated.View style={[styles.scanOverlay, { transform: [{ scale: scaleAnim }] }]} />
          <Ionicons name="document-text-outline" size={80} color="#1d4ed8" style={{ opacity: 0.4 }} />
        </GlassCard>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton} activeOpacity={0.8}>
            <GlassCard style={styles.controlCard}>
              <Ionicons name="trash-outline" size={20} color="#475569" />
              <Text style={styles.controlText}>Clear</Text>
            </GlassCard>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.controlButton, styles.primaryControl]} activeOpacity={0.8}>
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

          <TouchableOpacity style={styles.controlButton} activeOpacity={0.8}>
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
  viewfinder: {
    flex: 1,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    borderStyle: 'dashed',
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
