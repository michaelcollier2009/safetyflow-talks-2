import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import {
  collection,
  query,
  where,
  getDocs,
  setDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../firebaseConfig';

type Props = NativeStackScreenProps<RootStackParamList, 'TrainingRoster'>;

interface Employee {
  id: string;
  name: string;
  employeeNumber?: string;
  role?: string;
}

const TrainingRosterScreen: React.FC<Props> = ({ navigation, route }) => {
  const {
    meetingKey,
    unitId,
    meetingDate,
    meetingDisplayDate,
    primaryTitle,
    secondaryTitle,
  } = route.params;

  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    void loadData();
  }, [meetingKey, unitId]);

  const loadData = async () => {
    try {
      setLoading(true);

      // Load employees assigned to this unit/project
      const employeesRef = collection(db, 'employees');
      const qEmp = query(
        employeesRef,
        where('assignedUnitIds', 'array-contains', unitId),
      );
      const empSnap = await getDocs(qEmp);
      const empList: Employee[] = empSnap.docs.map((d) => {
        const data: any = d.data();
        return {
          id: d.id,
          name: data.name ?? 'Unnamed',
          employeeNumber: data.employeeNumber ?? undefined,
          role: data.role ?? undefined,
        };
      });
      setEmployees(empList);

      // Load any existing attendance for this meetingKey
      const rosterRef = collection(db, 'meetingRosters');
      const qRoster = query(rosterRef, where('meetingKey', '==', meetingKey));
      const rosterSnap = await getDocs(qRoster);
      const map: Record<string, boolean> = {};
      rosterSnap.forEach((docSnap) => {
        const data: any = docSnap.data();
        const empId: string | undefined = data.employeeId;
        if (empId) {
          map[empId] = !!data.present;
        }
      });
      setAttendance(map);
    } catch (err) {
      console.error('Error loading roster', err);
    } finally {
      setLoading(false);
    }
  };

  const togglePresent = async (emp: Employee) => {
    const current = !!attendance[emp.id];
    const next = !current;

    // Optimistic UI
    setAttendance((prev) => ({ ...prev, [emp.id]: next }));
    setSavingId(emp.id);

    try {
      const docId = `${meetingKey}_${emp.id}`;
      await setDoc(
        doc(db, 'meetingRosters', docId),
        {
          meetingKey,
          unitId,
          meetingDate,
          primaryTitle,
          secondaryTitle: secondaryTitle ?? null,
          employeeId: emp.id,
          employeeName: emp.name,
          present: next,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    } catch (err) {
      console.error('Error saving attendance', err);
      // Revert on error
      setAttendance((prev) => ({ ...prev, [emp.id]: current }));
    } finally {
      setSavingId(null);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons
            name="chevron-back"
            size={18}
            color="#E5E7EB"
            style={{ marginRight: 4 }}
          />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Training - Attendance</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.headingDate}>{meetingDisplayDate}</Text>
        <Text style={styles.metaText}>Primary topic: {primaryTitle}</Text>
        <Text style={styles.metaText}>
          Secondary topic: {secondaryTitle ? secondaryTitle : '—'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Crew roster</Text>
        <Text style={styles.metaText}>
          Tap a worker below to mark them present for this training.
        </Text>

        {loading ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color="#E5E7EB" />
            <Text style={styles.metaText}>Loading roster…</Text>
          </View>
        ) : employees.length === 0 ? (
          <Text style={styles.metaText}>
            No employees are assigned to this project yet.
          </Text>
        ) : (
          <View style={{ marginTop: 8 }}>
            {employees.map((emp) => {
              const present = !!attendance[emp.id];
              const isSaving = savingId === emp.id;
              return (
                <TouchableOpacity
                  key={emp.id}
                  style={[styles.row, present && styles.rowPresent]}
                  onPress={() => togglePresent(emp)}
                  disabled={isSaving}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nameText}>{emp.name}</Text>
                    <Text style={styles.metaTextSmall}>
                      {emp.employeeNumber ? `#${emp.employeeNumber} ` : ''}
                      {emp.role ? `• ${emp.role}` : ''}
                    </Text>
                  </View>
                  <View style={styles.statusPill}>
                    {isSaving ? (
                      <ActivityIndicator size="small" color="#022C22" />
                    ) : (
                      <Text style={styles.statusText}>
                        {present ? 'Signed' : 'Tap to sign'}
                      </Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  screenTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E5E7EB',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#020617',
  },
  headingDate: {
    color: '#e5e7eb',
    fontSize: 15,
    fontWeight: '600',
  },
  cardTitle: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  metaText: {
    color: '#9ca3af',
    fontSize: 11,
    marginTop: 2,
  },
  metaTextSmall: {
    color: '#6b7280',
    fontSize: 10,
    marginTop: 2,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
    marginBottom: 6,
    backgroundColor: '#020617',
  },
  rowPresent: {
    borderColor: '#22c55e',
    backgroundColor: '#022c22',
  },
  nameText: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#22c55e',
  },
  statusText: {
    color: '#022c22',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default TrainingRosterScreen;
