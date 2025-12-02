import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import * as Print from 'expo-print';
import { shareAsync } from 'expo-sharing';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type SavedOrientationsRoute = RouteProp<
  RootStackParamList,
  'SavedOrientations'
>;

interface OrientationSummary {
  id: string;
  unitId?: string | null;
  unitName?: string | null;
  dateLabel: string;
  supervisorName: string;
  focusArea: string;
  topicsCount: number;
  attendeesCount: number;
}

const SavedOrientationsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<SavedOrientationsRoute>();

  const unitId = route.params?.unitId;
  const unitName = route.params?.unitName ?? 'Project';

  const [items, setItems] = useState<OrientationSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [workingId, setWorkingId] = useState<string | null>(null);

  const loadOrientations = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const ref = collection(db, 'orientations');
      const qRef = unitId ? query(ref, where('unitId', '==', unitId)) : ref;
      const snap = await getDocs(qRef);

      const list: OrientationSummary[] = snap.docs.map(d => {
        const data: any = d.data();
        const rawDate: string | undefined = data.date;
        let dateLabel = '';
        if (typeof rawDate === 'string' && rawDate.trim().length > 0) {
          dateLabel = rawDate.trim();
        } else if (
          data.createdAt &&
          typeof data.createdAt.toDate === 'function'
        ) {
          const dt = data.createdAt.toDate() as Date;
          dateLabel = dt.toLocaleDateString();
        }

        const sections = Array.isArray(data.sections) ? data.sections : [];
        const attendees = Array.isArray(data.attendees) ? data.attendees : [];

        return {
          id: d.id,
          unitId: data.unitId ?? null,
          unitName: data.unitName ?? unitName,
          dateLabel: dateLabel || 'No date set',
          supervisorName: data.supervisorName ?? '',
          focusArea: data.focusArea ?? 'Jobsite orientation',
          topicsCount: sections.length,
          attendeesCount: attendees.length,
        };
      });

      list.sort((a, b) => a.dateLabel.localeCompare(b.dateLabel)).reverse();

      setItems(list);
    } catch (e) {
      console.error('Error loading orientations', e);
      setError(
        'Could not load saved orientations. Check your connection or Firestore rules.',
      );
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [unitId, unitName]);

  useEffect(() => {
    void loadOrientations();
  }, [loadOrientations]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (unitId) {
      navigation.navigate('ProjectDetail', { unitId, unitName });
    } else {
      navigation.navigate('Units');
    }
  };

  const buildHtmlForOrientation = (orientationData: any) => {
    const companyName = orientationData.companyName || 'SafetyFlow client';
    const projectName =
      orientationData.unitName || unitName || 'Project';
    const date = orientationData.date || '';
    const supervisorName = orientationData.supervisorName || '';
    const focusArea =
      orientationData.focusArea || 'Jobsite orientation';

    const jobNumber = orientationData.jobNumber || '';
    const jobAddressLine1 = orientationData.jobAddressLine1 || '';
    const jobCity = orientationData.jobCity || '';
    const jobState = orientationData.jobState || '';
    const jobZip = orientationData.jobZip || '';
    const jobContactName = orientationData.jobContactName || '';
    const jobContactPhone = orientationData.jobContactPhone || '';

    const addressParts: string[] = [];
    if (jobAddressLine1) addressParts.push(jobAddressLine1);
    const cityState = [jobCity, jobState].filter(Boolean).join(', ');
    if (cityState) addressParts.push(cityState);
    if (jobZip) addressParts.push(jobZip);
    const addressLine = addressParts.join(' · ');

    const contactLine = [jobContactName, jobContactPhone]
      .filter(Boolean)
      .join(' · ');

    const sections = Array.isArray(orientationData.sections)
      ? orientationData.sections
      : [];
    const attendees = Array.isArray(orientationData.attendees)
      ? orientationData.attendees
      : [];

    const topicsHtml = sections
      .map(
        (s: any, index: number) =>
          `<tr>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${index + 1}</td>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${(s.title || '').toString()}</td>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${(s.description || '').toString()}</td>
          </tr>`,
      )
      .join('');

    const attendeesHtml = attendees
      .map(
        (a: any, index: number) =>
          `<tr>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${index + 1}</td>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${(a.employeeName || a.name || '').toString()}</td>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${(a.role || a.employeeNumber || '').toString()}</td>
            <td style="padding:4px 8px;border-bottom:1px solid #e5e7eb;">${(a.initials || a.signature || '').toString()}</td>
          </tr>`,
      )
      .join('');

    const topicsTable =
      topicsHtml.length > 0
        ? `<table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:8px;">
             <thead>
               <tr>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">#</th>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">Topic</th>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">Summary</th>
               </tr>
             </thead>
             <tbody>${topicsHtml}</tbody>
           </table>`
        : '<p style="font-size:12px;color:#6b7280;margin-top:4px;">No topics recorded.</p>';

    const attendeesTable =
      attendeesHtml.length > 0
        ? `<table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:8px;">
             <thead>
               <tr>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">#</th>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">Name</th>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">Role / company</th>
                 <th style="text-align:left;padding:4px 8px;border-bottom:1px solid #9ca3af;">Initials / Signature</th>
               </tr>
             </thead>
             <tbody>${attendeesHtml}</tbody>
           </table>`
        : '<p style="font-size:12px;color:#6b7280;margin-top:4px;">No attendees recorded.</p>';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charSet="utf-8" />
        <title>Jobsite orientation</title>
      </head>
      <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:24px;color:#111827;">
        <div style="border-bottom:2px solid #e5e7eb;padding-bottom:8px;margin-bottom:16px;">
          <h1 style="font-size:22px;margin:0;color:#111827;">${companyName} – Jobsite Safety Orientation</h1>
          <p style="margin:4px 0 0;font-size:13px;color:#4b5563;">Project: ${projectName}</p>
        </div>
        <div style="margin-bottom:16px;font-size:13px;color:#111827;">
          <p style="margin:2px 0;"><strong>Date:</strong> ${date || '__________'}</p>
          <p style="margin:2px 0;"><strong>Supervisor / lead:</strong> ${
            supervisorName || '__________'
          }</p>
          <p style="margin:2px 0;"><strong>Orientation focus:</strong> ${focusArea}</p>
          <p style="margin:2px 0;"><strong>Job number:</strong> ${
            jobNumber || '__________'
          }</p>
          <p style="margin:2px 0;"><strong>Job address:</strong> ${
            addressLine || '__________'
          }</p>
          <p style="margin:2px 0;"><strong>Site contact:</strong> ${
            contactLine || '__________'
          }</p>
        </div>
        <div style="margin-bottom:20px;">
          <h2 style="font-size:16px;margin:0 0 4px;">Orientation topics</h2>
          ${topicsTable}
        </div>
        <div>
          <h2 style="font-size:16px;margin:0 0 4px;">Attendee roster</h2>
          ${attendeesTable}
        </div>
      </body>
      </html>
    `;
    return html;
  };

  const fetchOrientationWithAttendees = async (id: string) => {
    const refDoc = doc(db, 'orientations', id);
    const snap = await getDoc(refDoc);
    if (!snap.exists()) {
      const msg = 'This orientation record no longer exists.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return null;
    }
    const data: any = snap.data();

    const attendeesRef = collection(
      db,
      'jobsiteOrientations',
      id,
      'attendees',
    );
    const attSnap = await getDocs(attendeesRef);
    const attendees = attSnap.docs.map(d => d.data());

    return {
      ...data,
      attendees,
    };
  };

  const handleExportPdf = async (id: string) => {
    try {
      setWorkingId(id);
      const orientationData = await fetchOrientationWithAttendees(id);
      if (!orientationData) return;
      const html = buildHtmlForOrientation(orientationData);
      const file = await Print.printToFileAsync({ html });
      await shareAsync(file.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share orientation PDF',
      });
    } catch (e) {
      console.error('export orientation pdf error', e);
      const msg = 'Could not export this orientation as PDF.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
    } finally {
      setWorkingId(null);
    }
  };

  const handleEdit = (item: OrientationSummary) => {
    navigation.navigate('Orientation', {
      unitId: item.unitId || unitId,
      unitName: item.unitName || unitName,
      orientationId: item.id,
    });
  };

  const handleDelete = (item: OrientationSummary) => {
    const doDelete = async () => {
      try {
        setWorkingId(item.id);
        const refDoc = doc(db, 'orientations', item.id);
        await deleteDoc(refDoc);
        await loadOrientations();
      } catch (e) {
        console.error('delete orientation error', e);
        const msg = 'Could not delete this orientation record.';
        if (Platform.OS === 'web') {
          window.alert(msg);
        } else {
          Alert.alert('SafetyFlow', msg);
        }
      } finally {
        setWorkingId(null);
      }
    };

    if (Platform.OS === 'web') {
      const ok = window.confirm(
        'Delete this orientation record? This cannot be undone.',
      );
      if (ok) {
        void doDelete();
      }
    } else {
      Alert.alert(
        'Delete orientation?',
        'This will permanently remove this orientation record.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: () => void doDelete() },
        ],
      );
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
              color="#e5e7eb"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.backText}>Back to project</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.screenTitle}>Saved orientations</Text>

        {loading && (
          <View style={styles.loadingRow}>
            <ActivityIndicator color="#e5e7eb" />
            <Text style={styles.loadingText}>
              Loading saved orientations…
            </Text>
          </View>
        )}

        {!loading && error && items.length === 0 && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {!loading && !error && items.length === 0 && (
          <Text style={styles.emptyText}>
            No orientations have been logged for this project yet.
          </Text>
        )}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {items.map(item => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>{item.dateLabel}</Text>
              </View>
              <Text style={styles.cardMeta}>
                Lead: {item.supervisorName || '—'}
              </Text>
              <Text style={styles.cardMeta}>
                Focus: {item.focusArea || 'Jobsite orientation'}
              </Text>
              <Text style={styles.cardMeta}>
                Topics: {item.topicsCount} · Attendees: {item.attendeesCount}
              </Text>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.actionPill}
                  onPress={() => handleEdit(item)}
                  disabled={workingId === item.id}
                >
                  <Ionicons
                    name="create-outline"
                    size={14}
                    color="#e5e7eb"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.actionPillText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionPill}
                  onPress={() => handleExportPdf(item.id)}
                  disabled={workingId === item.id}
                >
                  <Ionicons
                    name="document-outline"
                    size={14}
                    color="#e5e7eb"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.actionPillText}>Export PDF</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionPill, styles.deletePill]}
                  onPress={() => handleDelete(item)}
                  disabled={workingId === item.id}
                >
                  <Ionicons
                    name="trash-outline"
                    size={14}
                    color="#fecaca"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.deletePillText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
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
    color: '#e5e7eb',
  },
  screenTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f9fafb',
    marginBottom: 8,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  loadingText: {
    fontSize: 11,
    color: '#9ca3af',
  },
  errorText: {
    fontSize: 11,
    color: '#fecaca',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
  },
  scroll: {
    flex: 1,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    backgroundColor: '#020617',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f9fafb',
  },
  cardMeta: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  actionPillText: {
    fontSize: 11,
    color: '#e5e7eb',
  },
  deletePill: {
    borderColor: '#7f1d1d',
    backgroundColor: '#111827',
  },
  deletePillText: {
    fontSize: 11,
    color: '#fecaca',
  },
});

export default SavedOrientationsScreen;
