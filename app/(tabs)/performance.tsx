import TopBar from '@/components/top-bar';
import React, { useMemo, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const NAVY = '#1B2A4A';
const TEAL = '#2EC4B6';
const BG = '#F5F6F8';

interface PerformanceRow {
  classCode: string;
  classworkTitle: string;
  totalItems: number;
  score: number;
  subject: string;
  schoolYear: string;
  semester: string;
}

const SCHOOL_YEAR_OPTIONS = ['All School Years', '2025-2026'];
const SEMESTER_OPTIONS = ['All Semesters', 'First Semester', 'Second Semester', 'Summer'];
const SUBJECT_OPTIONS = [
  'All Subjects',
  'Web Systems and Technologies',
  'Application Development - BSIT BA 3303',
];

const MOCK_PERFORMANCE: PerformanceRow[] = [
  // --- Web Systems and Technologies (First Semester) ---
  {
    classCode: 'ag08itoc',
    classworkTitle: 'PHP CRUD, SESSION LAB ACTIVITY',
    totalItems: 100,
    score: 88,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'PHP_MySQL Lab Activity',
    totalItems: 100,
    score: 92,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'Introduction to MVC and Web Frameworks Quiz',
    totalItems: 25,
    score: 20,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'PHP Basics wk10-11 Lab Activity',
    totalItems: 100,
    score: 85,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'Prelim Exam - Web Systems',
    totalItems: 60,
    score: 42,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'Midterm Exam - Web Systems',
    totalItems: 60,
    score: 48,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'CodeIgniter 4 Setup Activity',
    totalItems: 100,
    score: 95,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'Web Security Quiz',
    totalItems: 25,
    score: 18,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  {
    classCode: 'ag08itoc',
    classworkTitle: 'Final Exam - Web Systems',
    totalItems: 60,
    score: 45,
    subject: 'Web Systems and Technologies',
    schoolYear: '2025-2026',
    semester: 'First Semester',
  },
  // --- Application Development (Summer) ---
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Lab activity 1 - Basic react native app',
    totalItems: 100,
    score: 75,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Assignment No.1 (about yourself app)',
    totalItems: 100,
    score: 93,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Lab Activity - weather & app application',
    totalItems: 100,
    score: 98,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Quiz No.1 - React Native',
    totalItems: 25,
    score: 14,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Components_Props_State_Management Lab Activity',
    totalItems: 100,
    score: 93,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Prelim Exam Result - AppDev',
    totalItems: 60,
    score: 30,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Midterm Exam Results',
    totalItems: 60,
    score: 50,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'Laboratory Exam AppDev - Prelim',
    totalItems: 100,
    score: 92,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
  {
    classCode: 'fla2efbr',
    classworkTitle: 'API Integration and Backend Connectivity – Quiz',
    totalItems: 25,
    score: 0,
    subject: 'Application Development - BSIT BA 3303',
    schoolYear: '2025-2026',
    semester: 'Summer',
  },
];

type FilterKey = 'schoolYear' | 'semester' | 'subject';

export default function PerformanceScreen() {
  const [schoolYear, setSchoolYear] = useState('2025-2026');
  const [semester, setSemester] = useState('All Semesters');
  const [subject, setSubject] = useState('Application Development - BSIT BA 3303');

  const [activeFilter, setActiveFilter] = useState<FilterKey | null>(null);

  const filteredRows = useMemo(() => {
    return MOCK_PERFORMANCE.filter((row) => {
      const matchesYear = schoolYear === 'All School Years' || row.schoolYear === schoolYear;
      const matchesSemester = semester === 'All Semesters' || row.semester === semester;
      const matchesSubject = subject === 'All Subjects' || row.subject === subject;
      return matchesYear && matchesSemester && matchesSubject;
    });
  }, [schoolYear, semester, subject]);

  const getOptionsFor = (key: FilterKey) => {
    if (key === 'schoolYear') return SCHOOL_YEAR_OPTIONS;
    if (key === 'semester') return SEMESTER_OPTIONS;
    return SUBJECT_OPTIONS;
  };

  const getValueFor = (key: FilterKey) => {
    if (key === 'schoolYear') return schoolYear;
    if (key === 'semester') return semester;
    return subject;
  };

  const handleSelect = (key: FilterKey, value: string) => {
    if (key === 'schoolYear') setSchoolYear(value);
    else if (key === 'semester') setSemester(value);
    else setSubject(value);
    setActiveFilter(null);
  };

  const average = (score: number, total: number) =>
    total === 0 ? '0.00%' : `${((score / total) * 100).toFixed(2)}%`;

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitle}>My Performance</Text>

          <View style={styles.card}>
            {/* Filters */}
            <View style={styles.filterRow}>
              <FilterField
                label="School Year"
                value={schoolYear}
                onPress={() => setActiveFilter('schoolYear')}
              />
              <FilterField
                label="Semester"
                value={semester}
                onPress={() => setActiveFilter('semester')}
              />
              <FilterField
                label="Enrolled Subject"
                value={subject}
                onPress={() => setActiveFilter('subject')}
              />
            </View>

            {/* Table */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={tableStyles.table}>
                <View style={tableStyles.headerRow}>
                  <Text style={[tableStyles.headerCell, tableStyles.colClassCode]}>
                    Class Code
                  </Text>
                  <Text style={[tableStyles.headerCell, tableStyles.colTitle]}>
                    Classwork Title
                  </Text>
                  <Text style={[tableStyles.headerCell, tableStyles.colItems]}>
                    Total Items
                  </Text>
                  <Text style={[tableStyles.headerCell, tableStyles.colScore]}>Score</Text>
                  <Text style={[tableStyles.headerCell, tableStyles.colAverage]}>
                    Average
                  </Text>
                </View>

                {filteredRows.length === 0 ? (
                  <View style={tableStyles.emptyRow}>
                    <Text style={tableStyles.emptyText}>
                      No performance records found for the selected filters.
                    </Text>
                  </View>
                ) : (
                  filteredRows.map((row, i) => (
                    <View
                      key={i}
                      style={[
                        tableStyles.row,
                        i % 2 === 1 && { backgroundColor: '#FAFAFB' },
                      ]}
                    >
                      <Text style={[tableStyles.cell, tableStyles.colClassCode]}>
                        {row.classCode}
                      </Text>
                      <Text style={[tableStyles.cell, tableStyles.colTitle]}>
                        {row.classworkTitle}
                      </Text>
                      <Text style={[tableStyles.cell, tableStyles.colItems]}>
                        {row.totalItems}
                      </Text>
                      <Text style={[tableStyles.cell, tableStyles.colScore]}>
                        {row.score}
                      </Text>
                      <Text style={[tableStyles.cell, tableStyles.colAverage]}>
                        {average(row.score, row.totalItems)}
                      </Text>
                    </View>
                  ))
                )}
              </View>
            </ScrollView>
          </View>
        </ScrollView>

        {/* Filter picker modal */}
        <Modal visible={activeFilter !== null} transparent animationType="fade">
          <TouchableOpacity
            style={pickerStyles.overlay}
            activeOpacity={1}
            onPress={() => setActiveFilter(null)}
          >
            <View style={pickerStyles.sheet}>
              {activeFilter &&
                getOptionsFor(activeFilter).map((option, i) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      pickerStyles.optionRow,
                      i < getOptionsFor(activeFilter).length - 1 &&
                        pickerStyles.optionDivider,
                    ]}
                    onPress={() => handleSelect(activeFilter, option)}
                  >
                    <Text style={pickerStyles.optionText}>{option}</Text>
                    <View
                      style={[
                        pickerStyles.radioOuter,
                        getValueFor(activeFilter) === option && pickerStyles.radioOuterActive,
                      ]}
                    >
                      {getValueFor(activeFilter) === option && (
                        <View style={pickerStyles.radioInner} />
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    </View>
  );
}

function FilterField({
  label,
  value,
  onPress,
}: {
  label: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.filterField}>
      <Text style={styles.filterLabel}>{label}</Text>
      <TouchableOpacity style={styles.filterBox} onPress={onPress}>
        <Text style={styles.filterValue} numberOfLines={1}>
          {value}
        </Text>
        <Text style={styles.filterChevron}>▾</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BG },
  scrollContent: { padding: 16, paddingBottom: 40 },
  pageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2E2E2E',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  filterRow: {
    gap: 12,
    marginBottom: 16,
  },
  filterField: {},
  filterLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 4,
  },
  filterBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  filterValue: {
    fontSize: 13,
    color: '#374151',
    flex: 1,
  },
  filterChevron: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 8,
  },
});

const tableStyles = StyleSheet.create({
  table: { minWidth: 620 },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 10,
    marginBottom: 4,
  },
  headerCell: { fontSize: 12, fontWeight: '700', color: '#111827' },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F2F4',
  },
  cell: { fontSize: 12, color: '#374151' },
  colClassCode: { width: 90 },
  colTitle: { width: 260, paddingRight: 8 },
  colItems: { width: 90, textAlign: 'center' },
  colScore: { width: 70, textAlign: 'center' },
  colAverage: { width: 90, textAlign: 'right' },
  emptyRow: { paddingVertical: 32 },
  emptyText: { fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});

const pickerStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#25272B',
    borderRadius: 16,
    margin: 16,
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  optionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 17,
    flex: 1,
    marginRight: 12,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#4C9EEB',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4C9EEB',
  },
});