import TopBar from '@/components/top-bar';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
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

interface Material {
  id: string;
  icon: string;
  iconColor: string;
  title: string;
  description: string;
  datePosted: string;
}

const MATERIALS: Material[] = [
  {
    id: '1',
    icon: '📄',
    iconColor: '#E24B4A',
    title: 'Introduction to MVC and Web Frameworks',
    description: 'God Bless!',
    datePosted: 'November 11, 2025 at 1:19 PM',
  },
  {
    id: '2',
    icon: '📊',
    iconColor: '#EF9F27',
    title: 'Introduction to MVC and Web Frameworks',
    description: 'Practice the setup of CodeIgniter 4',
    datePosted: 'November 11, 2025 at 1:15 PM',
  },
  {
    id: '3',
    icon: '📝',
    iconColor: '#378ADD',
    title: 'Php CRUD, SESSION LAB ACTIVITY',
    description: 'Please follow the given instruction. Thank you!',
    datePosted: 'November 7, 2025 at 4:19 PM',
  },
  {
    id: '4',
    icon: '📊',
    iconColor: '#EF9F27',
    title: 'PHP_MySQL',
    description: 'Practice and Review!',
    datePosted: 'October 26, 2025 at 11:35 PM',
  },
  {
    id: '5',
    icon: '📊',
    iconColor: '#EF9F27',
    title: 'PHP_Basics_wk10-11',
    description: 'Practice and Review!',
    datePosted: 'October 26, 2025 at 11:33 PM',
  },
];

interface Classmate {
  id: string;
  name: string;
}

const CLASSMATES: Classmate[] = [
  { id: '1', name: 'URGE, KIMBERLY GUIA' },
  { id: '2', name: 'BETITA, NIEL FRANCIS BENEDICT J' },
  { id: '3', name: 'MACALALAD, RUEL B' },
  { id: '4', name: 'ALCARAZ, GEMWIL D.' },
  { id: '5', name: 'DESPO, ELMIRA A' },
  { id: '6', name: 'CATLI, AJ E' },
  { id: '7', name: 'DANDO, KING EXIQUIEL C' },
  { id: '8', name: 'PAGCALIWAGAN, ZETH RAMZY A' },
  { id: '9', name: 'TORRES, JOHN LEI T.' },
  { id: '10', name: 'CUENCA, IRISH KAYE D.' },
  { id: '11', name: 'CABATIAN, IVAN S' },
  { id: '12', name: 'RAMIREZ, JOSHUA P.' },
  { id: '13', name: 'ARINTON, LINDON MARTAL' },
  { id: '14', name: 'PEREZ, MARGARETTE M' },
  { id: '15', name: 'SALAZAR, JOSEFINA MATHILDA BIANCA H.' },
  { id: '16', name: 'CODIZAL, JESSA MAE' },
  { id: '17', name: 'ABELLERA, JARED JEFFREY A.' },
  { id: '18', name: 'VALIENTE, THERESA CABALLES' },
  { id: '19', name: 'ROSETE, JOAHNA MARI M.' },
  { id: '20', name: 'BENDAÑA, ROEL L' },
  { id: '21', name: 'ADRIAS, CLARENCE R' },
  { id: '22', name: 'DEPEÑA, EZRA D' },
  { id: '23', name: 'VALDEZ, YEOJ CEDRICK D.' },
  { id: '24', name: 'BAUSAS, RHEYVEN F' },
  { id: '25', name: 'FELICISIMO, ARAVHEIYL B' },
  { id: '26', name: 'CASTILLO, ERICH NICOLE B.' },
  { id: '27', name: 'MULINGBAYAN, GIAN PAOLO B.' },
  { id: '28', name: 'MENDOZA, CHRISTIAN PAUL E' },
  { id: '29', name: 'ESTAÑO, JAKE R' },
  { id: '30', name: 'MULINGBAYAN, KARL AXEL L' },
  { id: '31', name: 'TAPONGCO, SOFIA LA-ARNI B' },
  { id: '32', name: 'APOLONA, NAICEL P' },
  { id: '33', name: 'CAGULA, KAYE CEE C' },
  { id: '34', name: 'RUFFY, ANDREI ROMEO R' },
  { id: '35', name: 'PARIS, MICA DANAH P.' },
];

interface AttendanceRow {
  date: string;
  timeIn: string;
  status: string;
  points: string;
}

const ATTENDANCE: AttendanceRow[] = [
  { date: 'August 19, 2025', timeIn: '02:00 PM', status: 'Present - On Time', points: '-0' },
  { date: 'August 22, 2025', timeIn: '04:14 PM', status: 'Present - On Time', points: '-0' },
  { date: 'August 29, 2025', timeIn: '04:07 PM', status: 'Present - On Time', points: '-0' },
  { date: 'September 2, 2025', timeIn: '02:04 PM', status: 'Present - On Time', points: '-0' },
  { date: 'September 5, 2025', timeIn: '—', status: 'Absent', points: '-5' },
  { date: 'September 9, 2025', timeIn: '02:00 PM', status: 'Present - On Time', points: '-0' },
  { date: 'November 25, 2025', timeIn: '02:06 PM', status: 'Present - On Time', points: '-0' },
  { date: 'December 2, 2025', timeIn: '02:14 PM', status: 'Present - On Time', points: '-0' },
  { date: 'December 5, 2025', timeIn: '04:05 PM', status: 'Present - On Time', points: '-0' },
];

const TOTAL_POINTS = 95;

export default function ClassDetailsScreen() {
  const [activeTab, setActiveTab] = useState<TabKey>('stream');
  const [search, setSearch] = useState('');

  const filteredClassmates = CLASSMATES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitle}>
            Class Details: <Text style={styles.pageTitleLink}>Web Systems And Technologies - BSIT BA-3103</Text>
          </Text>

          <View style={styles.card}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabBar}
              contentContainerStyle={styles.tabBarContent}
            >
              {TABS.map((t) => {
                const isActive = activeTab === t.key;
                return (
                  <TouchableOpacity
                    key={t.key}
                    onPress={() => setActiveTab(t.key)}
                    style={[styles.tabItem, isActive && styles.tabItemActive]}
                  >
                    <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{t.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.tabContent}>
              {activeTab === 'stream' && <StreamTab />}
              {activeTab === 'materials' && <MaterialsTab />}
              {activeTab === 'classmates' && (
                <ClassmatesTab search={search} onSearchChange={setSearch} data={filteredClassmates} />
              )}
              {activeTab === 'attendance' && <AttendanceTab />}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function StreamTab() {
  return (
    <View style={streamStyles.wrap}>
      <View style={streamStyles.codeCard}>
        <Text style={streamStyles.codeLabel}>Class Code</Text>
        <Text style={streamStyles.codeValue}>ag08itoc</Text>
        <TouchableOpacity style={streamStyles.joinMeetButton}>
          <Text style={streamStyles.joinMeetText}>Join Meet</Text>
        </TouchableOpacity>
      </View>

      <View style={streamStyles.postsCard}>
        <TouchableOpacity style={streamStyles.addPostButton}>
          <Text style={streamStyles.addPostText}>+ Add Post (Available Soon)</Text>
        </TouchableOpacity>
        <View style={streamStyles.emptyState}>
          <Text style={streamStyles.emptyIcon}>💬</Text>
          <Text style={streamStyles.emptyText}>No posts yet. Be the first to share something with your class!</Text>
        </View>
      </View>
    </View>
  );
}

function MaterialsTab() {
  return (
    <View style={materialStyles.wrap}>
      {MATERIALS.map((m) => (
        <View key={m.id} style={materialStyles.item}>
          <View style={[materialStyles.iconBox, { backgroundColor: `${m.iconColor}1A` }]}>
            <Text style={materialStyles.iconText}>{m.icon}</Text>
          </View>
          <View style={materialStyles.textWrap}>
            <Text style={materialStyles.title}>{m.title}</Text>
            <Text style={materialStyles.description}>{m.description}</Text>
            <Text style={materialStyles.date}>Date Posted: {m.datePosted}</Text>
            <View style={materialStyles.buttonRow}>
              <TouchableOpacity style={materialStyles.viewButton}>
                <Text style={materialStyles.viewButtonText}>View File</Text>
              </TouchableOpacity>
              <TouchableOpacity style={materialStyles.downloadButton}>
                <Text style={materialStyles.downloadButtonText}>Download</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

function ClassmatesTab({
  search,
  onSearchChange,
  data,
}: {
  search: string;
  onSearchChange: (v: string) => void;
  data: Classmate[];
}) {
  return (
    <View style={classmateStyles.wrap}>
      <TextInput
        style={classmateStyles.search}
        placeholder="Search student..."
        placeholderTextColor="#9CA3AF"
        value={search}
        onChangeText={onSearchChange}
      />
      {data.map((c) => (
        <View key={c.id} style={classmateStyles.row}>
          <View style={classmateStyles.avatar}>
            <Text style={classmateStyles.avatarEmoji}>🧑</Text>
          </View>
          <Text style={classmateStyles.name}>{c.name}</Text>
          <Text style={classmateStyles.mailIcon}>✉️</Text>
        </View>
      ))}
    </View>
  );
}

function AttendanceTab() {
  return (
    <View style={attendanceStyles.wrap}>
      <View style={attendanceStyles.infoRow}>
        <View style={attendanceStyles.infoCell}>
          <Text style={attendanceStyles.infoLabel}>Sr Code</Text>
          <Text style={attendanceStyles.infoValue}>23-72774</Text>
        </View>
        <View style={attendanceStyles.infoCell}>
          <Text style={attendanceStyles.infoLabel}>Name</Text>
          <Text style={attendanceStyles.infoValue}>Joahna Mari M. Rosete</Text>
        </View>
      </View>

      <Text style={attendanceStyles.sheetTitle}>Attendance Sheet</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={attendanceStyles.headerRow}>
            <Text style={[attendanceStyles.headerCell, attendanceStyles.colDate]}>Date</Text>
            <Text style={[attendanceStyles.headerCell, attendanceStyles.colTime]}>Time In</Text>
            <Text style={[attendanceStyles.headerCell, attendanceStyles.colStatus]}>Status</Text>
            <Text style={[attendanceStyles.headerCell, attendanceStyles.colPoints]}>Points</Text>
          </View>
          {ATTENDANCE.map((row, i) => (
            <View
              key={i}
              style={[attendanceStyles.dataRow, i % 2 === 1 && attendanceStyles.dataRowAlt]}
            >
              <Text style={[attendanceStyles.dataCell, attendanceStyles.colDate]}>{row.date}</Text>
              <Text style={[attendanceStyles.dataCell, attendanceStyles.colTime]}>{row.timeIn}</Text>
              <Text
                style={[
                  attendanceStyles.dataCell,
                  attendanceStyles.colStatus,
                  row.status === 'Absent' && attendanceStyles.statusAbsent,
                ]}
              >
                {row.status}
              </Text>
              <Text style={[attendanceStyles.dataCell, attendanceStyles.colPoints]}>{row.points}</Text>
            </View>
          ))}
          <View style={attendanceStyles.totalRow}>
            <Text style={attendanceStyles.totalLabel}>Total Points:</Text>
            <Text style={[attendanceStyles.dataCell, attendanceStyles.colPoints, attendanceStyles.totalValue]}>
              {TOTAL_POINTS}
            </Text>
          </View>
        </View>
      </ScrollView>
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
  breadcrumb: {
    fontSize: 13,
    color: '#9AA0A6',
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2E2E2E',
    marginBottom: 16,
  },
  pageTitleLink: {
    color: NAVY,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tabBar: {
    backgroundColor: '#F1F3F5',
    borderBottomWidth: 1,
    borderBottomColor: '#DEE2E6',
  },
  tabBarContent: {
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  tabItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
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
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#868E96',
  },
  tabTextActive: {
    color: NAVY,
  },
  tabIndicator: {
    display: 'none',
  },
  tabContent: {
    padding: 16,
  },
});

const streamStyles = StyleSheet.create({
  wrap: {
    gap: 16,
  },
  codeCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  codeLabel: {
    fontSize: 12,
    color: '#9AA0A6',
  },
  codeValue: {
    fontSize: 20,
    fontWeight: '700',
    color: TEAL,
    marginTop: 6,
  },
  joinMeetButton: {
    marginTop: 12,
    backgroundColor: TEAL,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  joinMeetText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  postsCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
  },
  addPostButton: {
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  addPostText: {
    color: TEAL,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

const materialStyles = StyleSheet.create({
  wrap: {
    gap: 12,
  },
  item: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconText: {
    fontSize: 18,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
  },
  description: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  date: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  viewButton: {
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewButtonText: {
    color: TEAL,
    fontSize: 12,
    fontWeight: '600',
  },
  downloadButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  downloadButtonText: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '600',
  },
});

const classmateStyles = StyleSheet.create({
  wrap: {
    gap: 4,
  },
  search: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EAF1FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 15,
  },
  name: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  mailIcon: {
    fontSize: 14,
  },
});

const attendanceStyles = StyleSheet.create({
  wrap: {
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  infoCell: {
    flex: 1,
    padding: 10,
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  infoLabel: {
    fontSize: 11,
    color: '#9AA0A6',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 2,
  },
  sheetTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerCell: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  dataRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  dataRowAlt: {
    backgroundColor: '#FAFAFA',
  },
  dataCell: {
    fontSize: 11,
    color: '#4B5563',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  statusAbsent: {
    color: '#E24B4A',
    fontWeight: '600',
  },
  colDate: {
    width: 110,
  },
  colTime: {
    width: 90,
  },
  colStatus: {
    width: 130,
  },
  colPoints: {
    width: 60,
    textAlign: 'right',
  },
  totalRow: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    alignItems: 'center',
  },
  totalLabel: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: NAVY,
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 330,
  },
  totalValue: {
    fontWeight: '700',
    color: NAVY,
  },
});