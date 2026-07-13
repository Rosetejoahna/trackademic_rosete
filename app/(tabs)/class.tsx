import TopBar from '@/components/top-bar';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ClassItem {
  id: number;
  class_code: string;
  class_name: string;
  description: string;
  teacher_first_name: string;
  teacher_last_name: string;
  section: string;
  academic_year: string;
  semester: string;
  schedule: string;
  room: string;
}

const NAVY = '#1B2A4A';
const TEAL = '#2EC4B6';
const BG = '#F5F6F8';

const SEMESTER_OPTIONS = ['All Semesters', 'First Semester', 'Second Semester', 'Summer'];

// Sample class data - no database needed
const SAMPLE_CLASSES: ClassItem[] = [
  {
    id: 1,
    class_code: 'ag08itoc',
    class_name: 'Web Systems and Technologies',
    description: 'Web Systems and Technologies - BSIT BA-3103',
    teacher_first_name: 'Jason',
    teacher_last_name: 'Magsino',
    section: 'BSIT BA-3103',
    academic_year: '2025-2026',
    semester: 'First Semester',
    schedule: 'Tuesday 2:00-4:00 AM, Friday 4:00-7:00 AM',
    room: 'Lab 301'
  },
  {
    id: 2,
    class_code: 'APDEV',
    class_name: 'Application Development',
    description: 'Application Development - BSIT BA 3303',
    teacher_first_name: 'Jason',
    teacher_last_name: 'Magsino',
    section: 'BSIT BA-3303',
    academic_year: '2025-2026',
    semester: 'Summer',
    schedule: 'Monday 1:00-6:00 PM, Wednesday 1:00-6:00 PM',
    room: 'Lab 302'
  }
];

export default function ClassScreen() {
  const [classes] = useState<ClassItem[]>(SAMPLE_CLASSES);
  const [schoolYearFilter, setSchoolYearFilter] = useState<string>('All School Years');
  const [semesterFilter, setSemesterFilter] = useState<string>('All Semesters');
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinCode, setJoinCode] = useState('');

  const schoolYears = useMemo(
    () => ['All School Years', ...Array.from(new Set(classes.map((c) => c.academic_year))).sort()],
    [classes]
  );
  const semesters = SEMESTER_OPTIONS;

  const filteredClasses = classes.filter((c) => {
    const matchesYear = schoolYearFilter === 'All School Years' || c.academic_year === schoolYearFilter;
    const matchesSemester = semesterFilter === 'All Semesters' || c.semester === semesterFilter;
    return matchesYear && matchesSemester;
  });

  const handleJoinClass = () => {
    setShowJoinModal(false);
    setJoinCode('');
  };

  const handleViewClass = (classItem: ClassItem) => {
    if (classItem.class_code === 'APDEV') {
      router.push('./class-details-appdev' as any);
    } else {
      router.push('./class-details' as any);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <TopBar />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            {/* Filters */}
            <View style={styles.filterContainer}>
              <View style={styles.pickerWrapper}>
                <Text style={styles.pickerLabel}>School Year</Text>
                <View style={styles.picker}>
                  <Text
                    style={styles.pickerText}
                    onPress={() => {
                      const idx = schoolYears.indexOf(schoolYearFilter);
                      const next = (idx + 1) % schoolYears.length;
                      setSchoolYearFilter(schoolYears[next]);
                    }}
                  >
                    {schoolYearFilter} ▼
                  </Text>
                </View>
              </View>

              <View style={styles.pickerWrapper}>
                <Text style={styles.pickerLabel}>Semester</Text>
                <View style={styles.picker}>
                  <Text
                    style={styles.pickerText}
                    onPress={() => {
                      const idx = semesters.indexOf(semesterFilter);
                      const next = (idx + 1) % semesters.length;
                      setSemesterFilter(semesters[next]);
                    }}
                  >
                    {semesterFilter} ▼
                  </Text>
                </View>
              </View>
            </View>

            {/* Join class button */}
            <View style={styles.joinButtonRow}>
              <TouchableOpacity
                style={styles.joinButton}
                onPress={() => setShowJoinModal(true)}
              >
                <Text style={styles.joinButtonText}>+ Join Class</Text>
              </TouchableOpacity>
            </View>

            {/* Class list */}
            <View style={styles.classList}>
              {filteredClasses.length === 0 ? (
                <Text style={styles.emptyText}>No classes found for the selected filters.</Text>
              ) : (
                filteredClasses.map((cls) => (
                  <ClassCard key={cls.id} classItem={cls} onViewClass={handleViewClass} />
                ))
              )}
            </View>
          </View>
        </ScrollView>

        <Modal visible={showJoinModal} transparent animationType="fade">
          <JoinClassModal
            joinCode={joinCode}
            onChange={setJoinCode}
            onCancel={() => setShowJoinModal(false)}
            onSubmit={handleJoinClass}
          />
        </Modal>
      </SafeAreaView>
    </View>
  );
}

function parseSchedule(scheduleStr: string): { day: string; time: string }[] {
  if (!scheduleStr) return [];
  return scheduleStr.split(',').map((part) => {
    const trimmed = part.trim();
    const match = trimmed.match(/(\w+)\s(.+)/);
    if (match) {
      return { day: match[1], time: match[2] };
    }
    return { day: trimmed, time: '' };
  });
}

function ClassCard({
  classItem,
  onViewClass,
}: {
  classItem: ClassItem;
  onViewClass: (classItem: ClassItem) => void;
}) {
  const schedule = parseSchedule(classItem.schedule);

  return (
    <View style={cardStyles.container}>
      <View style={[cardStyles.header, { backgroundColor: '#2D8FE0' }]}>
        <View style={cardStyles.headerLeft}>
          <Text style={cardStyles.className}>{classItem.class_name}</Text>
          <Text style={cardStyles.detail}>
            <Text style={cardStyles.detailLabel}>Course:</Text> | {classItem.class_code}
          </Text>
          <Text style={cardStyles.detail}>
            <Text style={cardStyles.detailLabel}>Instructor:</Text> | {classItem.teacher_first_name} {classItem.teacher_last_name}
          </Text>
          <Text style={cardStyles.detail}>
            <Text style={cardStyles.detailLabel}>S.Y / Semester:</Text> | {classItem.academic_year} | {classItem.semester}
          </Text>
          <Text style={cardStyles.detail}>
            <Text style={cardStyles.detailLabel}>Section:</Text> | {classItem.section || 'N/A'}
          </Text>
        </View>
        <View style={cardStyles.avatarCircle}>
          <Text style={cardStyles.avatarEmoji}>👨‍🏫</Text>
        </View>
      </View>

      <View style={cardStyles.body}>
        <Text style={cardStyles.scheduleTitle}>Schedule:</Text>
        {schedule.length > 0 ? (
          schedule.map((s, i) => (
            <Text key={i} style={cardStyles.scheduleItem}>
              {s.day}: {s.time}
            </Text>
          ))
        ) : (
          <Text style={cardStyles.scheduleItem}>No schedule set</Text>
        )}

        <TouchableOpacity style={cardStyles.viewButton} onPress={() => onViewClass(classItem)}>
          <Text style={cardStyles.viewButtonText}>View Class</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function JoinClassModal({
  joinCode,
  onChange,
  onCancel,
  onSubmit,
}: {
  joinCode: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <View style={modalStyles.overlay}>
      <View style={modalStyles.container}>
        <Text style={modalStyles.title}>Join a class</Text>
        <Text style={modalStyles.label}>Class code</Text>
        <TextInput
          style={modalStyles.input}
          value={joinCode}
          onChangeText={onChange}
          placeholder="Enter class code"
          placeholderTextColor="#9CA3AF"
        />
        <View style={modalStyles.buttonRow}>
          <TouchableOpacity style={modalStyles.cancelButton} onPress={onCancel}>
            <Text style={modalStyles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[modalStyles.submitButton, !joinCode.trim() && modalStyles.submitDisabled]}
            onPress={onSubmit}
            disabled={!joinCode.trim()}
          >
            <Text style={modalStyles.submitText}>Join</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  filterContainer: {
    gap: 12,
  },
  pickerWrapper: {
    marginBottom: 4,
  },
  pickerLabel: {
    fontSize: 12,
    color: '#8A8F98',
    marginBottom: 4,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  pickerText: {
    fontSize: 14,
    color: '#374151',
  },
  joinButtonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: TEAL,
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  classList: {
    marginTop: 20,
    gap: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    paddingVertical: 32,
    fontSize: 14,
  },
});

const cardStyles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  headerLeft: {
    flex: 1,
  },
  className: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 22,
    textTransform: 'uppercase',
  },
  detail: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 8,
  },
  detailLabel: {
    fontWeight: '700',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarEmoji: {
    fontSize: 28,
  },
  body: {
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  scheduleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  scheduleItem: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  viewButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: TEAL,
    alignSelf: 'flex-start',
  },
  viewButtonText: {
    color: TEAL,
    fontSize: 13,
    fontWeight: '600',
  },
});

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: NAVY,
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
    fontSize: 14,
    color: '#374151',
    backgroundColor: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  cancelText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  submitButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: TEAL,
  },
  submitDisabled: {
    opacity: 0.5,
  },
  submitText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});