import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import GlassCard from '../components/GlassCard';
import { getStats, getRecentDocuments, saveDocument, formatDate } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 72,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.statusBar}>
            <Text style={styles.statusText}>09:41</Text>
            <Text style={styles.statusText}>PolarScan</Text>
          </View>

          <View style={styles.header}>
            <View>
              <Text style={styles.subtitle}>QUEUE READY</Text>
              <Text style={styles.title}>Hold steady</Text>
            </View>
            <GlassCard style={styles.chip}>
              <Text style={styles.chipText}>+ Batch</Text>
            </GlassCard>
          </View>

          <GlassCard style={styles.previewCard} intensity={40}>
            <GlassCard style={styles.docCard}>
              <Text style={styles.docLabel}>Current frame</Text>
              <Text style={styles.docTitle}>Invoice_094.png</Text>
              <Text style={styles.docMeta}>Auto edges • glare removed</Text>
            </GlassCard>

            <GlassCard style={styles.docCard}>
              <Text style={styles.docLabel}>Batch list</Text>
              <Text style={styles.docTitle}>6 pages staged</Text>
              <Text style={styles.docMeta}>Tap hold to reorder before export</Text>
            </GlassCard>
          </GlassCard>

          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>STABILIZER</Text>
            <View style={styles.progressTrack}>
              <Animated.View style={[styles.progressFill, { width: progressWidth }]}>
                <LinearGradient
                  colors={['#1d4ed8', '#38bdf8']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.progressGradient}
                />
              </Animated.View>
            </View>
          </View>

          <View style={styles.captureSection}>
            <TouchableOpacity style={styles.captureButton} activeOpacity={0.8}>
              <LinearGradient
                colors={['#ffffff', '#e4f0ff']}
                style={styles.captureGradient}
              >
                <Text style={styles.captureText}>Hold to scan</Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text style={styles.captureHint}>
              Haptic pulse guides you if the document drifts.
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
  previewCard: {
    borderRadius: 30,
    padding: 16,
    marginBottom: 20,
    gap: 14,
  },
  docCard: {
    borderRadius: 22,
    padding: 16,
  },
  docLabel: {
    fontSize: 10,
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 6,
  },
  docTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  docMeta: {
    fontSize: 12,
    color: '#94a3b8',
    fontFamily: 'Poppins_400Regular',
  },
  progressSection: {
    marginBottom: 24,
  },
  progressLabel: {
    fontSize: 11,
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 8,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(148, 163, 184, 0.3)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 5,
  },
  progressGradient: {
    flex: 1,
  },
  captureSection: {
    alignItems: 'center',
    gap: 12,
  },
  captureButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 0.4,
    shadowRadius: 70,
    elevation: 10,
  },
  captureGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1d4ed8',
  },
  captureHint: {
    fontSize: 12,
    color: '#64748b',
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
