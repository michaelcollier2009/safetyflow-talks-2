import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
  where,
  query,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type RosterRoute = RouteProp<RootStackParamList, 'OrientationRoster'>;

interface Employee {
  id: string;
  name: string;
  employeeNumber?: string;
}

interface RosterRow {
  id: string;
  employee?: Employee;
  isAdHoc?: boolean;
  displayName: string;
  employeeNumber?: string;
  present: boolean;
  initials: string;
}

const OrientationRosterScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RosterRoute>();

  const { orientationId, unitId, unitName } = route.params;

  const [rows, setRows] = useState<RosterRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletedRowIds, setDeletedRowIds] = useState<string[]>([]);

  const showAlert = (title: string, message: string) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(title + '\n\n' + message);
    } else {
      Alert.alert(title, message);
    }
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const employeesRef = collection(db, 'employees');
        const qEmployees = query(
          employeesRef,
          where('assignedUnitIds', 'array-contains', unitId),
        );
        const empSnap = await getDocs(qEmployees);

        const employees: Employee[] = empSnap.docs.map((d) => {
          const data: any = d.data();
          return {
            id: d.id,
            name: data.name ?? 'Unnamed',
            employeeNumber: data.employeeNumber ?? undefined,
          };
        });

        const employeeMap = new Map<string, Employee>();
        employees.forEach((e) => {
          employeeMap.set(e.id, e);
        });

        const attendeesRef = collection(
          db,
          'jobsiteOrientations',
          orientationId,
          'attendees',
        );
        const attSnap = await getDocs(attendeesRef);

        const employeeAttendeeMap = new Map<
          string,
          { present: boolean; initials: string }
        >();
        const adHocRows: RosterRow[] = [];

        attSnap.forEach((docSnap) => {
          const data: any = docSnap.data();
          const present =
            typeof data.present === 'boolean' ? data.present : true;
          const initials =
            typeof data.initials === 'string' ? data.initials : '';
          const employeeId =
            typeof data.employeeId === 'string' ? data.employeeId : null;

          if (employeeId && employeeMap.has(employeeId)) {
            employeeAttendeeMap.set(employeeId, { present, initials });
          } else {
            const nameRaw =
              typeof data.employeeName === 'string'
                ? data.employeeName.trim()
                : '';
            const displayName = nameRaw || 'Attendee';
            const employeeNumber =
              typeof data.employeeNumber === 'string'
                ? data.employeeNumber
                : undefined;

            adHocRows.push({
              id: docSnap.id,
              isAdHoc: true,
              displayName,
              employeeNumber,
              present,
              initials,
            });
          }
        });

        const employeeRows: RosterRow[] = employees.map((emp) => {
          const att = employeeAttendeeMap.get(emp.id);
          return {
            id: emp.id,
            employee: emp,
            isAdHoc: false,
            displayName: emp.name,
            employeeNumber: emp.employeeNumber,
            present: att ? att.present : false,
            initials: att ? att.initials : '',
          };
        });

        const combined: RosterRow[] = [...employeeRows, ...adHocRows];

        setRows(combined);
        setDeletedRowIds([]);
      } catch (err) {
        console.error('Error loading roster', err);
        setError('Could not load roster. Check your connection or Firestore rules.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [orientationId, unitId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const togglePresent = (id: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, present: !row.present }
          : row,
      ),
    );
  };

  const changeInitials = (id: string, value: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, initials: value }
          : row,
      ),
    );
  };

  const changeName = (id: string, value: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, displayName: value }
          : row,
      ),
    );
  };

  const handleAddAdHocRow = () => {
    const id =
      'adHoc-' +
      Date.now().toString() +
      '-' +
      Math.floor(Math.random() * 100000).toString();
    setRows((prev) => [
      ...prev,
      {
        id,
        isAdHoc: true,
        displayName: '',
        employeeNumber: undefined,
        present: true,
        initials: '',
      },
    ]);
  };

  const handleDeleteRow = (id: string) => {
    const confirmDelete = () => {
      setRows((prev) => prev.filter((row) => row.id !== id));
      setDeletedRowIds((prev) => [...prev, id]);
    };

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const ok = window.confirm(
        'Remove this attendee from the roster? This will delete them from this orientation.',
      );
      if (ok) {
        confirmDelete();
      }
    } else {
      Alert.alert(
        'Delete attendee?',
        'This will remove this attendee from this orientation roster.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: confirmDelete,
          },
        ],
      );
    }
  };

  const handleSaveRoster = async () => {
    try {
      setSaving(true);
      setError(null);

      // First delete removed rows from Firestore
      for (const id of deletedRowIds) {
        const ref = doc(
          db,
          'jobsiteOrientations',
          orientationId,
          'attendees',
          id,
        );
        await deleteDoc(ref);
      }

      // Then upsert remaining rows
      for (const row of rows) {
        if (!row.present && !row.initials.trim()) {
          const isBlankAdHoc =
            row.isAdHoc &&
            !row.displayName.trim() &&
            !row.initials.trim();
          if (isBlankAdHoc) {
            continue;
          }
          if (!row.isAdHoc && row.employee) {
            continue;
          }
        }

        const docId = row.id;
        const ref = doc(
          db,
          'jobsiteOrientations',
          orientationId,
          'attendees',
          docId,
        );

        const employeeId = row.employee ? row.employee.id : null;
        const employeeName =
          row.displayName.trim() ||
          (row.employee ? row.employee.name : 'Attendee');

        await setDoc(
          ref,
          {
            employeeId,
            employeeName,
            employeeNumber: row.employeeNumber ?? null,
            present: row.present,
            initials: row.initials.trim() || null,
            unitId,
            orientationId,
            isAdHoc: !!row.isAdHoc,
            updatedAt: serverTimestamp(),
          },
          { merge: true },
        );
      }

      setDeletedRowIds([]);
      showAlert(
        'Roster saved',
        'Orientation roster has been updated for this project.',
      );
    } catch (err) {
      console.error('Error saving roster', err);
      setError('Could not save roster. Try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons
              name="chevron-back"
              size={18}
              color="#E5E7EB"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.backText}>Back to orientation</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerCard}>
          <Text style={styles.title}>Orientation sign-in roster</Text>
          <Text style={styles.subtitle}>
            Project:{' '}
            <Text style={styles.projectName}>
              {unitName || 'Project'}
            </Text>
          </Text>
          <Text style={styles.helperText}>
            Mark who attended and capture initials so they can prove they were
            oriented on this site. Use the button below to add subs or visitors.
          </Text>

          <View style={styles.addRow}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddAdHocRow}
            >
              <Ionicons
                name="add-circle-outline"
                size={18}
                color="#A7F3D0"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.addButtonText}>
                Add attendee (subcontractor / visitor)
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {loading ? (
          <View style={styles.loadingCenter}>
            <ActivityIndicator size="small" color="#E5E7EB" />
            <Text style={styles.loadingText}>Loading roster…</Text>
          </View>
        ) : rows.length === 0 ? (
          <Text style={styles.emptyText}>
            No employees currently assigned to this project and no attendees
            recorded. Use the button above to add subs or visitors.
          </Text>
        ) : (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {rows.map((row) => (
              <View key={row.id} style={styles.rowCard}>
                <View style={styles.rowHeader}>
                  <TouchableOpacity
                    style={styles.presentToggle}
                    onPress={() => togglePresent(row.id)}
                  >
                    <Ionicons
                      name={
                        row.present
                          ? 'checkbox-outline'
                          : 'square-outline'
                      }
                      size={18}
                      color={row.present ? '#22C55E' : '#6B7280'}
                    />
                  </TouchableOpacity>
                  <View style={{ flex: 1 }}>
                    {row.isAdHoc || !row.employee ? (
                      <TextInput
                        value={row.displayName}
                        onChangeText={(v) =>
                          changeName(row.id, v)
                        }
                        placeholder="Attendee name"
                        placeholderTextColor="#4B5563"
                        style={styles.nameInput}
                      />
                    ) : (
                      <>
                        <Text style={styles.employeeName}>
                          {row.displayName}
                        </Text>
                        {row.employeeNumber ? (
                          <Text style={styles.employeeMeta}>
                            #{row.employeeNumber}
                          </Text>
                        ) : null}
                      </>
                    )}
                  </View>
                </View>
                <View style={styles.initialsRow}>
                  <Text style={styles.initialsLabel}>Initials</Text>
                  <TextInput
                    value={row.initials}
                    onChangeText={(v) =>
                      changeInitials(row.id, v)
                    }
                    placeholder="AB"
                    placeholderTextColor="#4B5563"
                    style={styles.initialsInput}
                    maxLength={4}
                  />
                </View>
                <View style={styles.rowFooter}>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteRow(row.id)}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={14}
                      color="#FCA5A5"
                      style={{ marginRight: 4 }}
                    />
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        <View style={styles.footerRow}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && { opacity: 0.7 },
            ]}
            onPress={handleSaveRoster}
            disabled={saving || loading || rows.length === 0}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#022C22" />
            ) : (
              <Text style={styles.saveButtonText}>Save roster</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  headerCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  subtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 4,
  },
  projectName: {
    fontWeight: '700',
    color: '#E5E7EB',
  },
  helperText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 6,
  },
  addRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#020617',
  },
  addButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#A7F3D0',
  },
  errorText: {
    fontSize: 11,
    color: '#FCA5A5',
    marginBottom: 6,
  },
  loadingCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  loadingText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  emptyText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 16,
  },
  scroll: {
    flex: 1,
    marginTop: 6,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  rowCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  presentToggle: {
    marginRight: 10,
  },
  employeeName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  employeeMeta: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  nameInput: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
  },
  initialsRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  initialsLabel: {
    fontSize: 11,
    color: '#E5E7EB',
    marginRight: 8,
  },
  initialsInput: {
    flex: 0,
    width: 80,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
  },
  rowFooter: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7F1D1D',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#111827',
  },
  deleteButtonText: {
    fontSize: 11,
    color: '#FCA5A5',
  },
  footerRow: {
    marginTop: 10,
  },
  saveButton: {
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default OrientationRosterScreen;
