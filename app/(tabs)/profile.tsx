import TopBar from '@/components/top-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

const NAVY = '#1B2A4A';
const TEAL = '#2EC4B6';
const BG = '#F5F6F8';

type ActiveTab = 'info' | 'qr';

interface StudentProfile {
  firstName: string;
  middleInitial: string;
  lastName: string;
  section: string;
  yearLevel: string;
  email: string;
  srCode: string;
  photoUri: string | null;
}

const STORAGE_KEY = '@trackademic_profile';
const INITIAL_PROFILE: StudentProfile = {
  firstName: 'Joahna Mari',
  middleInitial: 'M.',
  lastName: 'Rosete',
  section: 'BSIT BA-3103',
  yearLevel: '3',
  email: '23-72774@g.batstate-u.edu.ph',
  srCode: '23-72774',
  photoUri: null,
};

// Generate a unique QR data string from the user's profile info
const generateQrData = (profile: StudentProfile): string => {
  return JSON.stringify({
    srCode: profile.srCode,
    name: `${profile.firstName} ${profile.middleInitial} ${profile.lastName}`,
    section: profile.section,
    email: profile.email,
    timestamp: Date.now(),
  });
};

export default function ProfileScreen() {
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [draft, setDraft] = useState<StudentProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<ActiveTab>('info');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const qrRef = useRef<any>(null);

  // Load saved profile from AsyncStorage on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed: StudentProfile = JSON.parse(saved);
          setProfile(parsed);
          setDraft(parsed);
        }
      } catch (e) {
        console.log('Error loading profile:', e);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  // Save profile to AsyncStorage
  const saveProfile = useCallback(async (data: StudentProfile) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.log('Error saving profile:', e);
    }
  }, []);

  const fullName = `${profile.firstName} ${profile.middleInitial} ${profile.lastName}`;

  const handleFieldChange = (field: keyof StudentProfile, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateProfile = () => {
    setProfile(draft);
    setIsEditing(false);
    saveProfile(draft);
    Alert.alert('Success', 'Profile updated successfully.');
  };

  const handleCancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  // Copy image to permanent location so it persists across app restarts
  const saveImagePermanently = async (uri: string): Promise<string> => {
    try {
      const ext = uri.split('.').pop() || 'jpg';
      const fileName = `profile_photo_${Date.now()}.${ext}`;
      // @ts-ignore - expo-file-system types vary by SDK version
      const docDir = FileSystem.documentDirectory || FileSystem.cacheDirectory;
      const dest = `${docDir}${fileName}`;
      await FileSystem.copyAsync({ from: uri, to: dest });
      return dest;
    } catch (e) {
      console.log('Error saving image permanently:', e);
      return uri; // fallback to original uri
    }
  };

  // Pick image from gallery
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'We need access to your photo library to change your profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = await saveImagePermanently(result.assets[0].uri);
      const updated = { ...profile, photoUri: uri };
      setProfile(updated);
      setDraft(updated);
      saveProfile(updated);
    }
  };

  // Take photo with camera
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'We need camera access to take a profile picture.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = await saveImagePermanently(result.assets[0].uri);
      const updated = { ...profile, photoUri: uri };
      setProfile(updated);
      setDraft(updated);
      saveProfile(updated);
    }
  };

  const handleChangePhoto = () => {
    Alert.alert('Change Profile Picture', 'Choose an option', [
      { text: 'Take Photo', onPress: takePhoto },
      { text: 'Choose from Gallery', onPress: pickImage },
      { text: 'Remove Photo', style: 'destructive', onPress: () => {
        const updated = { ...profile, photoUri: null };
        setProfile(updated);
        setDraft(updated);
        saveProfile(updated);
      }},
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  // Save QR code to device gallery
  const saveQrToGallery = async (base64: string) => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'We need access to your photo library to save the QR code.');
        return false;
      }

      const fileName = `trackademic_qr_${profile.srCode}.png`;
      // @ts-ignore
      const docDir = FileSystem.documentDirectory || FileSystem.cacheDirectory;
      const fileUri = `${docDir}${fileName}`;

      // Write the base64 image to a file
      await FileSystem.writeAsStringAsync(fileUri, base64, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Save to device gallery
      await MediaLibrary.saveToLibraryAsync(fileUri);
      return true;
    } catch (e) {
      console.log('Error saving QR to gallery:', e);
      return false;
    }
  };

  // Share QR code file
  const shareQr = async (base64: string) => {
    try {
      const fileName = `trackademic_qr_${profile.srCode}.png`;
      // @ts-ignore
      const docDir = FileSystem.documentDirectory || FileSystem.cacheDirectory;
      const fileUri = `${docDir}${fileName}`;

      // Write the base64 image to a file
      await FileSystem.writeAsStringAsync(fileUri, base64, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Share the file using the system share dialog
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'image/png',
          dialogTitle: `QR Code for ${profile.srCode}`,
        });
      } else {
        Alert.alert('Saved', `QR code saved to app storage`);
      }
    } catch (e) {
      console.log('Error sharing QR:', e);
      Alert.alert('Error', 'Failed to share QR code.');
    }
  };

  // Show options: Save to Gallery or Share
  const saveAndShareQr = async () => {
    if (isDownloading || !qrRef.current) return;
    setIsDownloading(true);

    try {
      qrRef.current.toDataURL(async (base64: string) => {
        try {
          Alert.alert('QR Code', 'Choose an option', [
            {
              text: 'Save to Gallery',
              onPress: async () => {
                const success = await saveQrToGallery(base64);
                if (success) {
                  Alert.alert('Saved', 'QR code saved to your gallery.');
                } else {
                  Alert.alert('Error', 'Failed to save QR code to gallery.');
                }
                setIsDownloading(false);
              },
            },
            {
              text: 'Share',
              onPress: async () => {
                await shareQr(base64);
                setIsDownloading(false);
              },
            },
            {
              text: 'Cancel',
              style: 'cancel',
              onPress: () => setIsDownloading(false),
            },
          ]);
        } catch (e) {
          console.log('Error processing QR:', e);
          Alert.alert('Error', 'Failed to process QR code.');
          setIsDownloading(false);
        }
      });
    } catch (e) {
      console.log('Error downloading QR:', e);
      Alert.alert('Error', 'Failed to download QR code.');
      setIsDownloading(false);
    }
  };

  // Unique QR data string
  const qrData = generateQrData(profile);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: BG }}>
        <SafeAreaView style={styles.safeArea}>
          <TopBar />
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#8A8F98' }}>Loading profile...</Text>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* Banner section */}
          <View style={styles.bannerSection}>
            <View style={styles.avatarCircle}>
              {profile.photoUri ? (
                <Image source={{ uri: profile.photoUri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarEmoji}>🧑‍💼</Text>
              )}
            </View>
            <Text style={styles.userName}>{fullName}</Text>
            <Text style={styles.userSection}>{profile.section}</Text>

            <TouchableOpacity style={styles.updatePhotoButton} onPress={handleChangePhoto}>
              <Text style={styles.updatePhotoText}>Change Profile Picture</Text>
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'info' && styles.activeTab]}
              onPress={() => setActiveTab('info')}>
              <Text style={[styles.tabText, activeTab === 'info' && styles.activeTabText]}>
                Personal Info
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'qr' && styles.activeTab]}
              onPress={() => setActiveTab('qr')}>
              <Text style={[styles.tabText, activeTab === 'qr' && styles.activeTabText]}>
                My ID & QR Code
              </Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          {activeTab === 'info' ? (
            <View style={styles.infoCard}>
              <View style={styles.infoHeader}>
                <Text style={styles.infoTitle}>About Me</Text>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => {
                    if (isEditing) {
                      handleCancelEdit();
                    } else {
                      setDraft(profile);
                      setIsEditing(true);
                    }
                  }}>
                  <Text style={styles.editIcon}>
                    {isEditing ? '✖' : '✏️'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Field
                label="First Name"
                value={isEditing ? draft.firstName : profile.firstName}
                editable={isEditing}
                onChange={(v) => handleFieldChange('firstName', v)}
              />
              <Field
                label="Middle Initial"
                value={isEditing ? draft.middleInitial : profile.middleInitial}
                editable={isEditing}
                onChange={(v) => handleFieldChange('middleInitial', v)}
              />
              <Field
                label="Last Name"
                value={isEditing ? draft.lastName : profile.lastName}
                editable={isEditing}
                onChange={(v) => handleFieldChange('lastName', v)}
              />
              <Field
                label="Section"
                value={isEditing ? draft.section : profile.section}
                editable={isEditing}
                onChange={(v) => handleFieldChange('section', v)}
              />
              <Field
                label="Year Level"
                value={isEditing ? draft.yearLevel : profile.yearLevel}
                editable={isEditing}
                onChange={(v) => handleFieldChange('yearLevel', v)}
              />
              <Field
                label="Email"
                value={isEditing ? draft.email : profile.email}
                editable={isEditing}
                onChange={(v) => handleFieldChange('email', v)}
              />
              <Field
                label="SR Code"
                value={isEditing ? draft.srCode : profile.srCode}
                editable={isEditing}
                onChange={(v) => handleFieldChange('srCode', v)}
              />

              {isEditing && (
                <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
                  <TouchableOpacity
                    style={[styles.updateButton, { flex: 1 }]}
                    onPress={handleUpdateProfile}>
                    <Text style={styles.updateButtonText}>Save Changes</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.cancelButton, { flex: 1 }]}
                    onPress={handleCancelEdit}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : (
            <View style={styles.qrCard}>
              <View style={styles.qrHeader}>
                <Text style={styles.infoTitle}>My ID Card</Text>
              </View>

              {/* ID Card */}
              <View style={styles.idCard}>
                <View style={styles.idAvatarCircle}>
                  {profile.photoUri ? (
                    <Image source={{ uri: profile.photoUri }} style={styles.idAvatarImage} />
                  ) : (
                    <Text style={styles.idAvatarEmoji}>🧑‍💼</Text>
                  )}
                </View>
                <Text style={styles.idName}>{fullName}</Text>
                <Text style={styles.idSrCode}>SR Code: {profile.srCode}</Text>
                <Text style={styles.idSection}>{profile.section}</Text>

                {/* QR Code - using react-native-qrcode-svg */}
                <View style={styles.qrContainer}>
                  <QRCode
                    value={qrData}
                    size={160}
                    color={NAVY}
                    backgroundColor="#FFFFFF"
                    getRef={(ref) => { qrRef.current = ref; }}
                  />
                </View>

                <View style={styles.brandRow}>
                  <Text style={styles.brandIcon}>🎓</Text>
                  <Text style={styles.brandText}>Trackademic</Text>
                </View>
              </View>

              {/* Download QR Code button */}
              <TouchableOpacity
                style={styles.downloadQrButton}
                onPress={saveAndShareQr}
                disabled={isDownloading}>
                <Text style={styles.downloadQrText}>
                  {isDownloading ? 'Saving...' : 'Download QR Code'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Field({
  label,
  value,
  editable,
  onChange,
}: {
  label: string;
  value: string;
  editable: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <View style={fieldStyles.container}>
      <Text style={fieldStyles.label}>{label}</Text>
      {editable ? (
        <TextInput
          style={fieldStyles.input}
          value={value}
          onChangeText={onChange}
        />
      ) : (
        <View style={fieldStyles.valueBox}>
          <Text style={fieldStyles.value}>{value}</Text>
        </View>
      )}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: '#8A8F98',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#2E2E2E',
    backgroundColor: '#FFFFFF',
  },
  valueBox: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#F3F4F6',
  },
  value: {
    fontSize: 15,
    color: '#2E2E2E',
  },
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  bannerSection: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#E8EEF8',
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: NAVY,
    marginTop: 12,
  },
  userSection: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  updatePhotoButton: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: TEAL,
  },
  updatePhotoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: TEAL,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  activeTabText: {
    color: NAVY,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: NAVY,
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  updateButton: {
    backgroundColor: TEAL,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cancelButton: {
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 15,
    fontWeight: '700',
  },
  qrCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  qrHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  idCard: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    backgroundColor: BG,
  },
  idAvatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EAF1FB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#3B82F6',
    overflow: 'hidden',
  },
  idAvatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  idAvatarEmoji: {
    fontSize: 36,
  },
  idName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E2E2E',
    marginTop: 12,
  },
  idSrCode: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  idSection: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  qrContainer: {
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 4,
    backgroundColor: '#FFFFFF',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  brandIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  brandText: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
  },
  downloadQrButton: {
    width: '100%',
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: TEAL,
    alignItems: 'center',
  },
  downloadQrText: {
    color: TEAL,
    fontSize: 14,
    fontWeight: '600',
  },
});