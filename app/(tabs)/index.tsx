import TopBar from '@/components/top-bar';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

type Announcement = {
  id: string;
  title: string;
  body: string;
  date: string;
};

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'Good Evening!',
    body: 'Keep Safe....',
    date: 'August 26, 2025 10:56 PM',
  },
  {
    id: '2',
    title: 'Welcome To Trackademic System',
    body:
      'Welcome Back, Future IT Professionals!!\n\nHi everyone!\nPanibagong semester na naman—fresh start, new challenges, at syempre bagong learnings.\n\nAs IT students, hindi lang tayo basta nag-aaral ng codes o systems. We\'re training ourselves to solve real-world problems, to innovate, and to think like future developers, engineers, and tech leaders.\n\nThis school year, let\'s push ourselves to:\n✅ Explore beyond the basics\n✅ Collaborate and share ideas\n✅ Fail fast, learn faster\n✅ And most of all—enjoy the journey!\n\nRemember, the best projects and skills come from consistency and teamwork. Kaya ready na ba kayo? Let\'s code, create, and conquer this school year together!!!',
    date: 'August 17, 2025 11:46 PM',
  },
];

const NAVY = '#1B2A4A';
const TEAL = '#1AAFA5';
const BG = '#F5F6F8';

export default function HomeTabScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const userName = 'Joahna Mari Rosete';
  const announcements = DEFAULT_ANNOUNCEMENTS;

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitle}>Home</Text>
          <Text style={styles.breadcrumb}>🏠 / My Dashboard</Text>

          {/* Welcome card */}
          <View style={styles.welcomeCard}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>🧑‍💼</Text>
            </View>
            <View style={styles.welcomeTextWrap}>
              <Text style={styles.welcomeTitle}>Welcome back, {userName}!</Text>
              <Text style={styles.welcomeSubtitle}>
                Glad to see you again. Check your classes, updates, and performance below.
              </Text>
            </View>
          </View>

          {/* Announcements */}
          <View style={styles.announcementSection}>
            <Text style={styles.sectionHeader}>📣 Announcement Section</Text>

            {announcements.map((item) => {
              const isExpanded = expandedId === item.id;
              const isLong = item.body.length > 150;
              const displayBody =
                isLong && !isExpanded ? item.body.slice(0, 150) + '...' : item.body;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.announcementCard}
                  activeOpacity={0.8}
                  onPress={() => isLong && setExpandedId(isExpanded ? null : item.id)}
                >
                  <Text style={styles.announcementTitle}>
                    Greetings: <Text style={styles.announcementTitleHighlight}>{item.title}</Text>
                  </Text>
                  <Text style={styles.announcementDate}>{item.date}</Text>
                  <Text style={styles.announcementBody}>{displayBody}</Text>
                  {isLong && (
                    <Text style={styles.readMore}>{isExpanded ? 'Show less' : 'Read more'}</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2E2E2E',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  breadcrumb: {
    fontSize: 13,
    color: '#9AA0A6',
    marginBottom: 16,
  },
  welcomeCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EAF1FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarEmoji: {
    fontSize: 26,
  },
  welcomeTextWrap: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2E2E2E',
    marginBottom: 2,
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: '#8A8F98',
  },
  announcementSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2E2E2E',
    marginBottom: 14,
  },
  announcementCard: {
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  announcementTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEAL,
    marginBottom: 2,
  },
  announcementTitleHighlight: {
    fontWeight: '600',
  },
  announcementDate: {
    fontSize: 12,
    color: '#9AA0A6',
    marginBottom: 6,
  },
  announcementBody: {
    fontSize: 13,
    color: TEAL,
    lineHeight: 19,
  },
  readMore: {
    fontSize: 12,
    color: NAVY,
    fontWeight: '600',
    marginTop: 6,
  },
});