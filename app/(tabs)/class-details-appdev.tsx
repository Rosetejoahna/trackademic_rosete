import TopBar from '@/components/top-bar';
import { useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const NAVY = '#1B2A4A';
const TEAL = '#2EC4B6';
const BG = '#F5F6F8';

type TabKey = 'stream' | 'materials' | 'classmates' | 'attendance';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'stream', label: 'Stream' },
  { key: 'materials', label: 'Learning Materials' },
  { key: 'classmates', label: 'My Classmates' },
  { key: 'attendance', label: 'Attendance' },
];

/* ---------------------------- Mock data ---------------------------- */

const MOCK_CLASS_CODE = 'fla2efbr';
const MOCK_MEET_LINK = 'https://meet.google.com/';

interface LearningMaterial {
  id: string;
  title: string;
  description: string;
  datePosted: string;
  fileUrl?: string;
}

const MOCK_MATERIALS: LearningMaterial[] = [
  {
    id: 'm1',
    title: 'Components Props and State Management p2',
    description: 'for Prelim Exam...',
    datePosted: 'June 21, 2026 at 9:21 PM',
  },
  {
    id: 'm2',
    title: 'Components Props and State Management p1',
    description: 'for Prelim Exam...',
    datePosted: 'June 21, 2026 at 9:19 PM',
  },
  {
    id: 'm3',
    title: '3. Application_Architecture_Blueprint',
    description: 'for Prelim Exam...',
    datePosted: 'June 19, 2026 at 12:19 PM',
  },
  {
    id: 'm4',
    title: '2. Modern_Application_Development',
    description: 'for Prelim Exam...',
    datePosted: 'June 19, 2026 at 12:06 PM',
  },
  {
    id: 'm5',
    title: '1. App_Development_Blueprint',
    description: 'for Prelim Exam...',
    datePosted: 'June 19, 2026 at 12:05 PM',
  },
  {
    id: 'm6',
    title: 'Components Props and State Management',
    description: 'For Prelim Exam...',
    datePosted: 'June 17, 2026 at 11:53 PM',
  },
  {
    id: 'm7',
    title: 'Introduction to React Native and Setup',
    description: 'Read and Review...',
    datePosted: 'June 16, 2026 at 10:44 PM',
  },
];

interface Classmate {
  id: string;
  name: string;
  email: string;
}

const MOCK_CLASSMATES: Classmate[] = [
  { id: 'c1', name: 'CABATIAN, IVAN S', email: 'ivan.cabatian@example.com' },
  { id: 'c2', name: 'ALCARAZ, GEMWIL D.', email: 'gemwil.alcaraz@example.com' },
  { id: 'c3', name: 'CODIZAL, JESSA MAE', email: 'jessamae.codizal@example.com' },
  { id: 'c4', name: 'ROSETE, JOAHNA MARI M.', email: 'joahna.rosete@example.com' },
  { id: 'c5', name: 'TAPONGCO, SOFIA LA-ARNI B', email: 'sofia.tapongco@example.com' },
  { id: 'c6', name: 'ESTAñO, JAKE R', email: 'jake.estano@example.com' },
  { id: 'c7', name: 'BENDAñA, ROEL L', email: 'roel.bendana@example.com' },
  { id: 'c8', name: 'MULINGBAYAN, KARL AXEL L', email: 'karlaxel.mulingbayan@example.com' },
  { id: 'c9', name: 'BETITA, NIEL FRANCIS BENEDICT J', email: 'niel.betita@example.com' },
  { id: 'c10', name: 'CATLI, AJ E', email: 'aj.catli@example.com' },
  { id: 'c11', name: 'SALAZAR, JOSEFINA MATHILDA BIANCA H.', email: 'josefina.salazar@example.com' },
  { id: 'c12', name: 'RAMIREZ, JOSHUA P.', email: 'joshua.ramirez@example.com' },
  { id: 'c13', name: 'DESPO, ELMIRA A', email: 'elmira.despo@example.com' },
  { id: 'c14', name: 'RUFFY, ANDREI ROMEO R', email: 'andreiromeo.ruffy@example.com' },
  { id: 'c15', name: 'VALIENTE, THERESA CABALLES', email: 'theresa.valiente@example.com' },
  { id: 'c16', name: 'ADRIAS, CLARENCE R', email: 'clarence.adrias@example.com' },
  { id: 'c17', name: 'APOLONA, NAICEL P', email: 'naicel.apolona@example.com' },
  { id: 'c18', name: 'PARIS, MICA DANAH P.', email: 'micadanah.paris@example.com' },
  { id: 'c19', name: 'ABELLERA, JARED JEFFREY A.', email: 'jaredjeffrey.abellera@example.com' },
  { id: 'c20', name: 'CAGULA, KAYE CEE C', email: 'kayecee.cagula@example.com' },
  { id: 'c21', name: 'MULINGBAYAN, GIAN PAOLO B.', email: 'gianpaolo.mulingbayan@example.com' },
  { id: 'c22', name: 'CASTILLO, ERICH NICOLE B.', email: 'erichnicole.castillo@example.com' },
  { id: 'c23', name: 'TORRES, JOHN LEI T.', email: 'johnlei.torres@example.com' },
  { id: 'c24', name: 'REYNON, JOHN LUKE D.', email: 'johnluke.reynon@example.com' },
  { id: 'c25', name: 'URGE, KIMBERLY GUIA', email: 'kimberly.urge@example.com' },
  { id: 'c26', name: 'BAUSAS, RHEYVEN F', email: 'rheyven.bausas@example.com' },
  { id: 'c27', name: 'PEREZ, MARGARETTE M', email: 'margarette.perez@example.com' },
  { id: 'c28', name: 'MENDOZA, CHRISTIAN PAUL E', email: 'christianpaul.mendoza@example.com' },
  { id: 'c29', name: 'CUENCA, IRISH KAYE D.', email: 'irishkaye.cuenca@example.com' },
  { id: 'c30', name: 'VALDEZ, YEOJ CEDRICK D.', email: 'yeojcedrick.valdez@example.com' },
  { id: 'c31', name: 'MACALALAD, RUEL B', email: 'ruel.macalalad@example.com' },
  { id: 'c32', name: 'ARINTON, LINDON MARTAL', email: 'lindonmartal.arinton@example.com' },
  { id: 'c33', name: 'FELICISIMO, ARAVHEIYL B', email: 'aravheiyl.felicisimo@example.com' },
  { id: 'c34', name: 'HIPOLITO, BIEN PAULO MENDOZA', email: 'bienpaulo.hipolito@example.com' },
  { id: 'c35', name: 'DANDO, KING EXIQUIEL C', email: 'kingexiquiel.dando@example.com' },
];

type AttendanceStatus = 'Present - On Time' | 'Present - Late' | 'Absent' | 'Excused';

interface AttendanceRecord {
  date: string;
  timeIn?: string;
  status: AttendanceStatus;
  points: number;
}

const MOCK_STUDENT = { srCode: '23-72774', name: 'Joahna Mari M.. Rosete' };

const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { date: 'June 15, 2026', timeIn: '12:59 PM', status: 'Present - On Time', points: -0 },
  { date: 'June 17, 2026', timeIn: '12:54 PM', status: 'Present - On Time', points: -0 },
  { date: 'June 20, 2026', timeIn: '07:00 AM', status: 'Present - On Time', points: -0 },
  { date: 'June 22, 2026', timeIn: '01:00 PM', status: 'Present - On Time', points: -0 },
  { date: 'June 24, 2026', timeIn: '01:00 PM', status: 'Present - On Time', points: -0 },
  { date: 'June 27, 2026', timeIn: '07:06 AM', status: 'Present - On Time', points: -0 },
  { date: 'June 29, 2026', timeIn: '01:07 PM', status: 'Present - On Time', points: -0 },
  { date: 'July 1, 2026', timeIn: '01:15 PM', status: 'Present - On Time', points: -0 },
  { date: 'July 4, 2026', timeIn: '07:08 AM', status: 'Present - On Time', points: -0 },
  { date: 'July 6, 2026', timeIn: '01:02 PM', status: 'Present - On Time', points: -0 },
  { date: 'July 8, 2026', timeIn: '01:06 PM', status: 'Present - On Time', points: -0 },
  { date: 'July 11, 2026', status: 'Absent', points: -5 },
];

const TOTAL_POINTS = 100 + MOCK_ATTENDANCE.reduce((sum, r) => sum + r.points, 0);

/* ------------------------------ Screen ------------------------------ */

export default function ClassDetailsScreen() {
  const params = useLocalSearchParams<{ id?: string; className?: string }>();
  const className = params.className ?? 'Class Details';

  const [activeTab, setActiveTab] = useState<TabKey>('stream');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClassmates = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_CLASSMATES;
    const q = searchQuery.trim().toLowerCase();
    return MOCK_CLASSMATES.filter((c) => c.name.toLowerCase().includes(q));
  }, [searchQuery]);

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.headerTitle}>
            Class Details: <Text style={styles.headerLink}>{className}</Text>
          </Text>

          <View style={styles.card}>
            {/* Tab bar - swipeable */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabBar}
              contentContainerStyle={styles.tabBarContent}
            >
              {TABS.map((tab) => (
                <TouchableOpacity
                  key={tab.key}
                  style={[styles.tabItem, activeTab === tab.key && styles.tabItemActive]}
                  onPress={() => setActiveTab(tab.key)}
                >
                  <Text
                    style={[
                      styles.tabLabel,
                      activeTab === tab.key && styles.tabLabelActive,
                    ]}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Tab content */}
            <View style={styles.tabContent}>
              {activeTab === 'stream' && <StreamTab />}
              {activeTab === 'materials' && <MaterialsTab />}
              {activeTab === 'classmates' && (
                <ClassmatesTab
                  classmates={filteredClassmates}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              )}
              {activeTab === 'attendance' && <AttendanceTab />}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

/* ------------------------------ Tabs ------------------------------- */

function StreamTab() {
  return (
    <View style={streamStyles.container}>
      <View style={streamStyles.codeCard}>
        <Text style={streamStyles.codeLabel}>Class Code</Text>
        <Text style={streamStyles.codeValue}>{MOCK_CLASS_CODE}</Text>
        <TouchableOpacity
          style={streamStyles.meetButton}
          onPress={() => Linking.openURL(MOCK_MEET_LINK)}
        >
          <Text style={streamStyles.meetButtonText}>Join Meet</Text>
        </TouchableOpacity>
      </View>

      <View style={streamStyles.postsSection}>
        <View style={streamStyles.postsHeader}>
          <TouchableOpacity style={streamStyles.addPostButton} disabled>
            <Text style={streamStyles.addPostText}>+ Add Post (Available Soon)</Text>
          </TouchableOpacity>
        </View>
        <View style={streamStyles.emptyPosts}>
          <Text style={streamStyles.emptyIcon}>💬</Text>
          <Text style={streamStyles.emptyText}>
            No posts yet. Be the first to share something with your class!
          </Text>
        </View>
      </View>
    </View>
  );
}

function MaterialsTab() {
  return (
    <View style={materialsStyles.container}>
      {MOCK_MATERIALS.map((m) => (
        <View key={m.id} style={materialsStyles.item}>
          <View style={materialsStyles.iconBox}>
            <Text style={materialsStyles.iconText}>P</Text>
          </View>
          <View style={materialsStyles.itemBody}>
            <Text style={materialsStyles.itemTitle}>{m.title}</Text>
            <Text style={materialsStyles.itemDesc}>{m.description}</Text>
            <Text style={materialsStyles.itemDate}>Date Posted: {m.datePosted}</Text>
          </View>
          <View style={materialsStyles.itemActions}>
            <TouchableOpacity style={materialsStyles.viewButton}>
              <Text style={materialsStyles.viewButtonText}>View File</Text>
            </TouchableOpacity>
            <TouchableOpacity style={materialsStyles.downloadButton}>
              <Text style={materialsStyles.downloadButtonText}>Download</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

function ClassmatesTab({
  classmates,
  searchQuery,
  onSearchChange,
}: {
  classmates: Classmate[];
  searchQuery: string;
  onSearchChange: (v: string) => void;
}) {
  return (
    <View style={classmatesStyles.container}>
      <TextInput
        style={classmatesStyles.searchInput}
        value={searchQuery}
        onChangeText={onSearchChange}
        placeholder="Search student..."
        placeholderTextColor="#9CA3AF"
      />
      <View style={classmatesStyles.list}>
        {classmates.length === 0 ? (
          <Text style={classmatesStyles.emptyText}>No students found.</Text>
        ) : (
          classmates.map((c) => (
            <View key={c.id} style={classmatesStyles.row}>
              <View style={classmatesStyles.avatar}>
                <Text style={classmatesStyles.avatarText}>
                  {c.name.trim().charAt(0)}
                </Text>
              </View>
              <Text style={classmatesStyles.name} numberOfLines={1}>
                {c.name}
              </Text>
              <TouchableOpacity onPress={() => Linking.openURL(`mailto:${c.email}`)}>
                <Text style={classmatesStyles.mailIcon}>✉️</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

function AttendanceTab() {
  return (
    <View style={attendanceStyles.container}>
      <View style={attendanceStyles.studentRow}>
        <View style={attendanceStyles.studentCell}>
          <Text style={attendanceStyles.studentLabel}>Sr Code</Text>
          <Text style={attendanceStyles.studentValue}>{MOCK_STUDENT.srCode}</Text>
        </View>
        <View style={attendanceStyles.studentCell}>
          <Text style={attendanceStyles.studentLabel}>Name</Text>
          <Text style={attendanceStyles.studentValue}>{MOCK_STUDENT.name}</Text>
        </View>
      </View>

      <Text style={attendanceStyles.sheetTitle}>Attendance Sheet</Text>

      <View style={attendanceStyles.headerRow}>
        <Text style={[attendanceStyles.headerCell, { flex: 1.2 }]}>Date</Text>
        <Text style={[attendanceStyles.headerCell, { flex: 1 }]}>Time In</Text>
        <Text style={[attendanceStyles.headerCell, { flex: 1.4 }]}>Status</Text>
        <Text style={[attendanceStyles.headerCell, { flex: 0.8, textAlign: 'right' }]}>
          Points
        </Text>
      </View>

      {MOCK_ATTENDANCE.map((r, i) => (
        <View
          key={i}
          style={[
            attendanceStyles.row,
            i % 2 === 1 && { backgroundColor: '#FAFAFB' },
          ]}
        >
          <Text style={[attendanceStyles.cell, { flex: 1.2 }]}>{r.date}</Text>
          <Text style={[attendanceStyles.cell, { flex: 1 }]}>{r.timeIn ?? '-'}</Text>
          <Text
            style={[
              attendanceStyles.cell,
              { flex: 1.4 },
              r.status === 'Absent' && attendanceStyles.absentText,
            ]}
          >
            {r.status}
          </Text>
          <Text
            style={[
              attendanceStyles.cell,
              { flex: 0.8, textAlign: 'right' },
              r.points < 0 && attendanceStyles.negativeText,
            ]}
          >
            {r.points}
          </Text>
        </View>
      ))}

      <View style={attendanceStyles.totalRow}>
        <Text style={attendanceStyles.totalLabel}>Total Points:</Text>
        <Text style={attendanceStyles.totalValue}>{TOTAL_POINTS}</Text>
      </View>
    </View>
  );
}

/* ------------------------------ Styles ------------------------------ */

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BG },
  scrollContent: { padding: 16, paddingBottom: 40 },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  headerLink: {
    color: NAVY,
    textDecorationLine: 'underline',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  tabBar: {
    backgroundColor: '#F1F3F5',
    borderBottomWidth: 1,
    borderBottomColor: '#DEE2E6',
    paddingTop: 8,
    paddingLeft: 8,
  },
  tabBarContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  tabItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: '#E9ECEF',
    marginRight: 2,
    borderWidth: 1,
    borderColor: '#DEE2E6',
    borderBottomWidth: 0,
    position: 'relative',
    top: 1,
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#FFFFFF',
    zIndex: 1,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#868E96',
  },
  tabLabelActive: {
    color: NAVY,
  },
  tabContent: {
    padding: 16,
  },
});

const streamStyles = StyleSheet.create({
  container: { gap: 16 },
  codeCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  codeLabel: { fontSize: 12, color: '#8A8F98', marginBottom: 4 },
  codeValue: { fontSize: 22, fontWeight: '700', color: TEAL, marginBottom: 12 },
  meetButton: {
    backgroundColor: TEAL,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  meetButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  postsSection: { gap: 12 },
  postsHeader: { flexDirection: 'row', justifyContent: 'flex-end' },
  addPostButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  addPostText: { fontSize: 12, color: '#9CA3AF' },
  emptyPosts: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 40,
    alignItems: 'center',
    gap: 8,
  },
  emptyIcon: { fontSize: 28 },
  emptyText: { fontSize: 13, color: '#9CA3AF', textAlign: 'center', paddingHorizontal: 24 },
});

const materialsStyles = StyleSheet.create({
  container: { gap: 12 },
  item: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#FDECE4',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  iconText: { color: '#EA580C', fontWeight: '700', fontSize: 13 },
  itemBody: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  itemDesc: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  itemDate: { fontSize: 11, color: '#9CA3AF', marginTop: 6 },
  itemActions: { gap: 8 },
  viewButton: {
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewButtonText: { color: TEAL, fontSize: 12, fontWeight: '600' },
  downloadButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  downloadButtonText: { color: '#9CA3AF', fontSize: 12, fontWeight: '600' },
});

const classmatesStyles = StyleSheet.create({
  container: { gap: 12 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#374151',
  },
  list: { gap: 0 },
  emptyText: { textAlign: 'center', color: '#9CA3AF', paddingVertical: 24, fontSize: 13 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F2F4',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  name: { flex: 1, fontSize: 13, color: '#374151', fontWeight: '500' },
  mailIcon: { fontSize: 16 },
});

const attendanceStyles = StyleSheet.create({
  container: {},
  studentRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  studentCell: {
    flex: 1,
    padding: 10,
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  studentLabel: { fontSize: 11, color: '#9CA3AF', marginBottom: 2 },
  studentValue: { fontSize: 13, fontWeight: '600', color: '#111827' },
  sheetTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    backgroundColor: '#F3F4F6',
    paddingVertical: 8,
    textAlign: 'center',
    borderRadius: 6,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  headerCell: { fontSize: 12, fontWeight: '700', color: '#374151' },
  row: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F2F4',
  },
  cell: { fontSize: 12, color: '#374151' },
  absentText: { color: '#DC2626', fontWeight: '600' },
  negativeText: { color: '#DC2626' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 6,
    backgroundColor: '#F9FAFB',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  totalLabel: { fontSize: 13, fontWeight: '700', color: '#111827' },
  totalValue: { fontSize: 13, fontWeight: '700', color: '#111827' },
});