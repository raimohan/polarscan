import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import GlassCard from '../components/GlassCard';
import { getUserData, logout } from '../utils/auth';
import { getStats } from '../utils/storage';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ totalScans: 0, totalFolders: 1, totalStorage: '0 MB' });

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const userData = await getUserData();
    const statsData = await getStats();
    setUser(userData);
    setStats(statsData);
  };

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const getInitials = () => {
    if (!user) return 'U';
    if (user.displayName) {
      const names = user.displayName.split(' ');
      return names.length > 1 
        ? names[0][0] + names[1][0] 
        : names[0][0] + (names[0][1] || '');
    }
    return user.email ? user.email[0].toUpperCase() : 'U';
  };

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

          <View style={styles.profileHero}>
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              {user?.photoURL ? (
                <Image source={{ uri: user.photoURL }} style={styles.avatarImage} />
              ) : (
                <LinearGradient
                  colors={['#1d4ed8', '#38bdf8']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatar}
                >
                  <Text style={styles.avatarText}>{getInitials()}</Text>
                </LinearGradient>
              )}
              <View style={styles.editBadge}>
                <Ionicons name="camera" size={16} color="#ffffff" />
              </View>
            </TouchableOpacity>
            <Text style={styles.profileName}>{user?.displayName || 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
            {user?.about && <Text style={styles.profileAbout}>{user.about}</Text>}
          </View>

          <View style={styles.statsGrid}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalScans}</Text>
              <Text style={styles.statLabel}>Scans</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalFolders}</Text>
              <Text style={styles.statLabel}>Folders</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalStorage}</Text>
              <Text style={styles.statLabel}>Storage</Text>
            </GlassCard>
          </View>

          <View style={styles.menu}>
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <GlassCard style={styles.menuItem}>
                <Ionicons name="person-outline" size={22} color="#1d4ed8" />
                <Text style={styles.menuText}>Edit Profile</Text>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Settings')}
            >
              <GlassCard style={styles.menuItem}>
                <Ionicons name="settings-outline" size={22} color="#1d4ed8" />
                <Text style={styles.menuText}>Settings</Text>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.8}>
              <GlassCard style={styles.menuItem}>
                <Ionicons name="cloud-download-outline" size={22} color="#1d4ed8" />
                <Text style={styles.menuText}>Export Data</Text>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Help')}
            >
              <GlassCard style={styles.menuItem}>
                <Ionicons name="help-circle-outline" size={22} color="#1d4ed8" />
                <Text style={styles.menuText}>Help & Support</Text>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.8} onPress={handleLogout}>
              <GlassCard style={styles.menuItem}>
                <Ionicons name="log-out-outline" size={22} color="#ef4444" />
                <Text style={[styles.menuText, { color: '#ef4444' }]}>Sign Out</Text>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </GlassCard>
            </TouchableOpacity>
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
    marginBottom: 24,
  },
  statusText: {
    fontSize: 12,
    color: '#94a3b8',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontFamily: 'Poppins_600SemiBold',
  },
  profileHero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 10,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#ffffff',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 10,
  },
  editBadge: {
    position: 'absolute',
    bottom: 12,
    right: 0,
    backgroundColor: '#1d4ed8',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  avatarText: {
    fontSize: 40,
    fontFamily: 'Poppins_700Bold',
    color: '#ffffff',
  },
  profileName: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#64748b',
    marginBottom: 8,
  },
  profileAbout: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#475569',
    textAlign: 'center',
    paddingHorizontal: 32,
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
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
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menu: {
    gap: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    gap: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: '#0f172a',
  },
});
