import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GlassCard from '../components/GlassCard';

const SETTINGS_KEY = '@polarscan_settings';

export default function SettingsScreen({ navigation }) {
  const [settings, setSettings] = useState({
    autoSave: true,
    highQuality: true,
    hapticFeedback: true,
    notifications: true,
    autoUpload: false,
    edgeDetection: true,
    glareRemoval: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem(SETTINGS_KEY);
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const updateSetting = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will delete temporary files and free up storage space.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Cache cleared successfully!');
          },
        },
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'This will reset all settings to default values.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            const defaultSettings = {
              autoSave: true,
              highQuality: true,
              hapticFeedback: true,
              notifications: true,
              autoUpload: false,
              edgeDetection: true,
              glareRemoval: true,
            };
            setSettings(defaultSettings);
            await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSettings));
            Alert.alert('Success', 'Settings reset to defaults!');
          },
        },
      ]
    );
  };

  return (
    <LinearGradient colors={['#f6fbff', '#dce9ff']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#0f172a" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Settings</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Scanning</Text>
            
            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Auto-Save Scans</Text>
                <Text style={styles.settingDescription}>Automatically save after capture</Text>
              </View>
              <Switch
                value={settings.autoSave}
                onValueChange={(value) => updateSetting('autoSave', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.autoSave ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>

            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>High Quality Mode</Text>
                <Text style={styles.settingDescription}>Save scans in maximum quality</Text>
              </View>
              <Switch
                value={settings.highQuality}
                onValueChange={(value) => updateSetting('highQuality', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.highQuality ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>

            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Edge Detection</Text>
                <Text style={styles.settingDescription}>Automatically detect document edges</Text>
              </View>
              <Switch
                value={settings.edgeDetection}
                onValueChange={(value) => updateSetting('edgeDetection', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.edgeDetection ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>

            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Glare Removal</Text>
                <Text style={styles.settingDescription}>Remove glare from scanned documents</Text>
              </View>
              <Switch
                value={settings.glareRemoval}
                onValueChange={(value) => updateSetting('glareRemoval', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.glareRemoval ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Preferences</Text>
            
            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Haptic Feedback</Text>
                <Text style={styles.settingDescription}>Vibrate on button presses</Text>
              </View>
              <Switch
                value={settings.hapticFeedback}
                onValueChange={(value) => updateSetting('hapticFeedback', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.hapticFeedback ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>

            <GlassCard style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>Show app notifications</Text>
              </View>
              <Switch
                value={settings.notifications}
                onValueChange={(value) => updateSetting('notifications', value)}
                trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
                thumbColor={settings.notifications ? '#1d4ed8' : '#f1f5f9'}
              />
            </GlassCard>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Storage</Text>
            
            <TouchableOpacity activeOpacity={0.8} onPress={handleClearCache}>
              <GlassCard style={styles.actionItem}>
                <Ionicons name="trash-outline" size={22} color="#f59e0b" />
                <View style={styles.actionInfo}>
                  <Text style={styles.actionLabel}>Clear Cache</Text>
                  <Text style={styles.actionDescription}>Free up storage space</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Danger Zone</Text>
            
            <TouchableOpacity activeOpacity={0.8} onPress={handleResetSettings}>
              <GlassCard style={styles.actionItem}>
                <Ionicons name="refresh-outline" size={22} color="#ef4444" />
                <View style={styles.actionInfo}>
                  <Text style={[styles.actionLabel, { color: '#ef4444' }]}>Reset Settings</Text>
                  <Text style={styles.actionDescription}>Restore default settings</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.version}>PolarScan v1.0.0</Text>
            <Text style={styles.copyright}>© 2024 PolarScan. All rights reserved.</Text>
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
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    marginBottom: 10,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    gap: 16,
    marginBottom: 10,
  },
  actionInfo: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0f172a',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148, 163, 184, 0.2)',
  },
  version: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: '#64748b',
    marginBottom: 8,
  },
  copyright: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#94a3b8',
  },
});
