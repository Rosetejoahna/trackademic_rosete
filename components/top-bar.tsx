import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { ClassIcon, HomeIcon, LogoutIcon, PerformanceIcon } from './icons';

const NAVY = '#1B2A4A';
const TEAL = '#2EC4B6';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRAWER_WIDTH = SCREEN_WIDTH * 0.75;
const PROFILE_STORAGE_KEY = '@trackademic_profile';

interface ProfileData {
  firstName: string;
  middleInitial: string;
  lastName: string;
  email: string;
  srCode: string;
  photoUri: string | null;
}

const DEFAULT_PROFILE: ProfileData = {
  firstName: 'Joahna Mari',
  middleInitial: 'M.',
  lastName: 'Rosete',
  email: '23-72774@g.batstate-u.edu.ph',
  srCode: '23-72774',
  photoUri: null,
};

export default function TopBar() {
  const [drawerEnabled, setDrawerEnabled] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const drawerAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  const fullName = `${profile.firstName} ${profile.middleInitial} ${profile.lastName}`;

  // Load profile from AsyncStorage
  const loadProfile = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed: ProfileData = JSON.parse(saved);
        setProfile(parsed);
      }
    } catch (e) {
      console.log('Error loading profile for drawer:', e);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // Re-load profile when drawer opens to get latest data
  useEffect(() => {
    if (drawerEnabled) {
      loadProfile();
    }
  }, [drawerEnabled, loadProfile]);

  const toggleDrawerSwitch = (value: boolean) => {
    setDrawerEnabled(value);
    Animated.timing(drawerAnim, {
      toValue: value ? 0 : -DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    if (drawerEnabled) {
      Animated.timing(drawerAnim, {
        toValue: -DRAWER_WIDTH,
        duration: 300,
        useNativeDriver: true,
      }).start();
      setDrawerEnabled(false);
    }
  };

  const handleGoToProfile = () => {
    setMenuVisible(false);
    closeDrawer();
    router.navigate('/(tabs)/profile');
  };

  const handleGoToClass = () => {
    closeDrawer();
    router.navigate('/(tabs)/class');
  };

  const handleGoToHome = () => {
    closeDrawer();
    router.navigate('/(tabs)');
  };

  const handleGoToPerformance = () => {
    closeDrawer();
    router.navigate('/(tabs)/performance');
  };

  const handleLogout = () => {
    setMenuVisible(false);
    closeDrawer();
    router.replace('/signin');
  };

  return (
    <>
      {/* Top bar */}
      <View style={styles.statusBarSpacer} />
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <Switch
            value={drawerEnabled}
            onValueChange={toggleDrawerSwitch}
            trackColor={{ false: '#D1D5DB', true: TEAL }}
            thumbColor={drawerEnabled ? '#FFFFFF' : '#F4F3F4'}
          />
        </View>
        <View style={styles.topBarCenter}>
          <Text style={styles.topBarIcon}>🎓</Text>
          <Text style={styles.topBarTitle}>Trackademic</Text>
        </View>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setMenuVisible((v) => !v)}
        >
          <Text style={styles.iconText}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Overlay when drawer is open */}
      {drawerEnabled && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeDrawer}
        />
      )}

      {/* Overlay + dropdown menu when the "..." button is tapped */}
      {menuVisible && (
        <>
          <TouchableOpacity
            style={styles.overlay}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          />
          <View style={styles.dropdownMenu}>
            <View style={styles.dropdownPointer} />
            <TouchableOpacity style={styles.dropdownItem} onPress={handleGoToProfile}>
              <Text style={styles.dropdownIcon}>👤</Text>
              <Text style={styles.dropdownText}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dropdownItem} onPress={handleLogout}>
              <Text style={styles.dropdownIcon}>↪️</Text>
              <Text style={styles.dropdownText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Drawer */}
      <Animated.View
        style={[
          styles.drawer,
          { transform: [{ translateX: drawerAnim }] },
        ]}
      >
        <View style={styles.drawerHeader}>
          <View style={styles.drawerAvatarCircle}>
            {profile.photoUri ? (
              <Image source={{ uri: profile.photoUri }} style={styles.drawerAvatarImage} />
            ) : (
              <Text style={styles.drawerAvatarEmoji}>🧑‍💼</Text>
            )}
          </View>
          <Text style={styles.drawerUserName}>{fullName}</Text>
          <Text style={styles.drawerUserEmail}>{profile.email}</Text>
        </View>

        <View style={styles.drawerMenuContainer}>
          <View style={styles.drawerMenuTop}>
            <TouchableOpacity style={styles.drawerMenuItem} onPress={handleGoToHome}>
              <View style={styles.drawerMenuIcon}>
                <HomeIcon size={22} />
              </View>
              <Text style={styles.drawerMenuText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerMenuItem} onPress={handleGoToClass}>
              <View style={styles.drawerMenuIcon}>
                <ClassIcon size={22} />
              </View>
              <Text style={styles.drawerMenuText}>Class</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.drawerMenuItem} onPress={handleGoToPerformance}>
              <View style={styles.drawerMenuIcon}>
                <PerformanceIcon size={22} />
              </View>
              <Text style={styles.drawerMenuText}>My Performance</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.drawerMenuBottom}>
            <View style={styles.drawerDivider} />
            <TouchableOpacity style={styles.drawerMenuItem} onPress={handleLogout}>
              <View style={styles.drawerMenuIcon}>
                <LogoutIcon size={22} />
              </View>
              <Text style={[styles.drawerMenuText, { color: '#E53935' }]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  statusBarSpacer: {
    height: 24,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
    color: NAVY,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBarCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBarIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: NAVY,
  },
  // Dropdown menu
  dropdownMenu: {
    position: 'absolute',
    top: 88,
    right: 16,
    width: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 20,
  },
  dropdownPointer: {
    position: 'absolute',
    top: -8,
    right: 24,
    width: 16,
    height: 16,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  dropdownIcon: {
    fontSize: 18,
    marginRight: 14,
  },
  dropdownText: {
    fontSize: 16,
    color: '#2E2E2E',
    fontWeight: '500',
  },
  // Drawer styles
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 10,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: DRAWER_WIDTH,
    height: '100%',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
    paddingTop: 50,
    zIndex: 15,
  },
  drawerHeader: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    marginBottom: 8,
  },
  drawerAvatarCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#EAF1FB',
    alignItems: 'center',
    justifyContent: 'center',
   marginBottom: 12,
    overflow: 'hidden',
  },
  drawerAvatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
  },
  drawerAvatarEmoji: {
    fontSize: 32,
  },
  drawerUserName: {
    fontSize: 17,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 4,
  },
  drawerUserEmail: {
    fontSize: 13,
    color: '#8A8F98',
  },
  drawerMenuContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  drawerMenuTop: {
    paddingHorizontal: 16,
  },
  drawerMenuBottom: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  drawerMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  drawerMenuIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  drawerMenuText: {
    fontSize: 16,
    color: '#2E2E2E',
    fontWeight: '500',
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginVertical: 8,
  },
});