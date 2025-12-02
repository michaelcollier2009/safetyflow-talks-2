import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { collection, getDocs, query, where } from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';
import type { SafetyFocus } from '../data/trainings';

type RosterMethod = 'manual' | 'link';

interface RosterAttendee {
  name: string;
  signature: string;
  method: RosterMethod;
  signedAt: string; // ISO string
}

interface SavedTraining {
  id: string;
  meetingKey?: string;
  meetingType?: string;
  meetingDate?: string; // "YYYY-MM-DD"
  meetingLocalDateTime?: string;
  ledByName?: string;
  unitId?: string;
  unitName?: string;
  unitType?: string;
  jobNumber?: string | null;
  jobAddress?: string | null;
  jobContactName?: string | null;
  jobContactPhone?: string | null;
  trainingId?: string | null;
  trainingTitle?: string | null;
  secondaryTrainingId?: string | null;
  secondaryTrainingTitle?: string | null;
  safetyFocus?: SafetyFocus | string;
  weather?: string | null;
  location?: string | null;
  notes?: string | null;
  expectedAttendeeCount?: number | null;
  rosterLinksSentAt?: string | null;
  attendees?: RosterAttendee[] | null;
}

type SavedTrainingsRoute = RouteProp<RootStackParamList, 'SavedTrainings'>;

const getFocusLabel = (focus?: SafetyFocus | string): string => {
  switch (focus) {
    case 'OSHA_CONSTRUCTION':
      return 'OSHA Construction';
    case 'OSHA_GENERAL_INDUSTRY':
      return 'OSHA General Industry';
    case 'MSHA':
      return 'MSHA Mining';
    case 'HSE':
      return 'HSE (UK / EU)';
    case 'OHS':
      return 'OHS (Canada / AUS)';
    default:
      return 'General Safety';
  }
};

const formatDisplayDate = (value?: string): string => {
  if (!value) return 'Date not set';
  try {
    const [y, m, d] = value.split('-').map((v) => parseInt(v, 10));
    if (!y || !m || !d) return value;
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return value;
  }
};

// Must match NewMeetingScreen buildMeetingKey
const buildMeetingKey = (
  unitId: string,
  meetingDate: string,
  trainingId: string,
): string => {
  return `${unitId}__${meetingDate}__${trainingId}`;
};

const SavedTrainingsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<SavedTrainingsRoute>();
  const unitId = route.params?.unitId;

  const [loading, setLoading] = useState(true);
  const [trainings, setTrainings] = useState<SavedTraining[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!unitId) {
        setTrainings([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        // 1) Load meetings
        const meetingsRef = collection(db, 'meetings');
        const qRef = query(
          meetingsRef,
          where('meetingType', '==', 'WeeklySafetyTraining'),
          where('unitId', '==', unitId),
        );
        const snap = await getDocs(qRef);

        const rows: SavedTraining[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data() as any;
          rows.push({
            id: docSnap.id,
            meetingType: data.meetingType,
            meetingDate: data.meetingDate,
            meetingLocalDateTime: data.meetingLocalDateTime,
            ledByName: data.ledByName,
            unitId: data.unitId,
            unitName: data.unitName,
            unitType: data.unitType,
            jobNumber: data.jobNumber ?? null,
            jobAddress: data.jobAddress ?? null,
            jobContactName: data.jobContactName ?? null,
            jobContactPhone: data.jobContactPhone ?? null,
            trainingId: data.trainingId ?? null,
            trainingTitle: data.trainingTitle ?? null,
            secondaryTrainingId: data.secondaryTrainingId ?? null,
            secondaryTrainingTitle: data.secondaryTrainingTitle ?? null,
            safetyFocus: data.safetyFocus ?? 'OSHA_CONSTRUCTION',
            weather: data.weather ?? null,
            location: data.location ?? null,
            notes: data.notes ?? null,
            expectedAttendeeCount: data.expectedAttendeeCount ?? null,
            rosterLinksSentAt: data.rosterLinksSentAt ?? null,
            attendees: null,
          });
        });

        // 2) Load meeting rosters for this unit and group by meetingKey
        const rosterRef = collection(db, 'meetingRosters');
        const qRoster = query(rosterRef, where('unitId', '==', unitId));
        const rosterSnap = await getDocs(qRoster);

        const rosterByMeetingKey: Record<string, RosterAttendee[]> = {};

        rosterSnap.forEach((docSnap) => {
          const data: any = docSnap.data();
          if (!data.meetingKey || !data.employeeName) return;
          if (!data.present) return;

          const key = String(data.meetingKey);
          const signedAt =
            data.updatedAt &&
            typeof data.updatedAt.toDate === 'function'
              ? data.updatedAt.toDate().toISOString()
              : '';

          const attendee: RosterAttendee = {
            name: data.employeeName,
            signature: '✔ Present',
            method: 'manual',
            signedAt,
          };

          if (!rosterByMeetingKey[key]) {
            rosterByMeetingKey[key] = [];
          }
          rosterByMeetingKey[key].push(attendee);
        });

        // 3) Attach meetingKey + attendees to each meeting row
        rows.forEach((row) => {
          if (!row.meetingDate || !row.trainingId) {
            row.meetingKey = undefined;
            row.attendees = null;
            return;
          }
          const key = buildMeetingKey(
            unitId,
            row.meetingDate,
            row.trainingId,
          );
          row.meetingKey = key;
          row.attendees = rosterByMeetingKey[key] ?? null;
        });

        // 4) Sort by meetingDate descending
        rows.sort((a, b) => {
          const aKey = a.meetingDate || '';
          const bKey = b.meetingDate || '';
          if (aKey === bKey) return 0;
          return aKey < bKey ? 1 : -1;
        });

        setTrainings(rows);
      } catch (err) {
        console.error('Error loading saved trainings', err);
        if (Platform.OS === 'web') {
          window.alert('There was a problem loading saved trainings.');
        } else {
          Alert.alert(
            'SafetyFlow',
            'There was a problem loading saved trainings.',
          );
        }
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [unitId]);

  const filteredTrainings = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return trainings;

    return trainings.filter((t) => {
      const fields = [
        t.unitName || '',
        t.jobNumber || '',
        t.trainingTitle || '',
        t.secondaryTrainingTitle || '',
        t.ledByName || '',
        t.meetingDate || '',
        getFocusLabel(t.safetyFocus),
      ];
      const haystack = fields.join(' ').toLowerCase();
      return haystack.includes(needle);
    });
  }, [trainings, search]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const buildPrintableHtmlForMeeting = (meeting: SavedTraining): string => {
    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const primaryTitle = meeting.trainingTitle || 'Primary topic not set';
    const secondaryTitle =
      meeting.secondaryTrainingTitle || 'No secondary topic selected';

    const metaLines: string[] = [];

    metaLines.push(
      `<p><strong>Safety focus:</strong> ${escape(
        getFocusLabel(meeting.safetyFocus as SafetyFocus | string),
      )}</p>`,
    );

    if (meeting.meetingDate) {
      metaLines.push(
        `<p><strong>Date:</strong> ${escape(
          formatDisplayDate(meeting.meetingDate),
        )}</p>`,
      );
    }
    if (meeting.meetingLocalDateTime) {
      metaLines.push(
        `<p><strong>Local date &amp; time:</strong> ${escape(
          meeting.meetingLocalDateTime,
        )}</p>`,
      );
    }
    if (meeting.unitName) {
      metaLines.push(
        `<p><strong>Project:</strong> ${escape(meeting.unitName)}</p>`,
      );
    }
    if (meeting.jobNumber) {
      metaLines.push(
        `<p><strong>Job #:</strong> ${escape(String(meeting.jobNumber))}</p>`,
      );
    }
    if (meeting.ledByName) {
      metaLines.push(
        `<p><strong>Training instructor:</strong> ${escape(
          meeting.ledByName,
        )}</p>`,
      );
    }
    if (meeting.location) {
      metaLines.push(
        `<p><strong>Location:</strong> ${escape(meeting.location)}</p>`,
      );
    }
    if (meeting.weather) {
      metaLines.push(
        `<p><strong>Weather:</strong> ${escape(String(meeting.weather))}</p>`,
      );
    }

    metaLines.push(
      `<p><strong>Primary topic:</strong> ${escape(primaryTitle)}</p>`,
    );
    metaLines.push(
      `<p><strong>Secondary topic:</strong> ${escape(secondaryTitle)}</p>`,
    );

    if (meeting.notes) {
      metaLines.push(
        `<p><strong>Notes:</strong> ${escape(meeting.notes)}</p>`,
      );
    }

    const attendees: RosterAttendee[] = meeting.attendees || [];
    const rosterLines: string[] = [];
    rosterLines.push('<h2>Crew roster & digital signatures</h2>');
    rosterLines.push(
      '<table border="1" cellspacing="0" cellpadding="4" style="border-collapse:collapse;margin-top:4px;width:100%;">',
    );
    rosterLines.push(
      '<tr><th>Name</th><th>Signature</th><th>Method</th><th>Signed at</th></tr>',
    );
    if (attendees.length === 0) {
      rosterLines.push(
        '<tr><td colspan="4" style="text-align:center;">No attendees recorded.</td></tr>',
      );
    } else {
      attendees.forEach((a) => {
        rosterLines.push(
          `<tr><td>${escape(a.name)}</td><td>${escape(
            a.signature,
          )}</td><td>${escape(
            a.method === 'manual' ? 'On-device' : 'Link',
          )}</td><td>${escape(a.signedAt)}</td></tr>`,
        );
      });
    }
    rosterLines.push('</table>');

    if (meeting.ledByName && meeting.meetingDate) {
      rosterLines.push(
        `<p style="margin-top:8px;font-size:12px;">Each person listed above confirms they attended <strong>${escape(
          primaryTitle,
        )}</strong>${
          meeting.secondaryTrainingTitle
            ? ` (with secondary topic: <strong>${escape(
                secondaryTitle,
              )}</strong>)`
            : ''
        } on <strong>${escape(
          formatDisplayDate(meeting.meetingDate),
        )}</strong>, instructed by <strong>${escape(
          meeting.ledByName,
        )}</strong>.</p>`,
      );
    }

    const title =
      primaryTitle ||
      meeting.unitName ||
      'SafetyFlow Training Roster';

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Training – ${escape(title)}</title>
<style>
  body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 24px; color: #111827; }
  h1 { font-size: 22px; margin-bottom: 4px; }
  h2 { font-size: 18px; margin-top: 18px; }
  h3 { font-size: 15px; margin-top: 12px; }
  h4 { font-size: 14px; margin-top: 8px; }
  p { font-size: 13px; line-height: 1.5; }
  ul, ol { font-size: 13px; margin-left: 20px; }
  th { background:#f3f4f6; }
</style>
</head>
<body>
  <h1>Training – ${escape(title)}</h1>
  ${metaLines.join('')}
  ${rosterLines.join('')}
</body>
</html>
    `.trim();

    return html;
  };

  const handleExport = (meeting: SavedTraining) => {
    if (Platform.OS === 'web') {
      try {
        const html = buildPrintableHtmlForMeeting(meeting);
        const win = window.open('', '_blank');
        if (!win) {
          window.alert('Popup blocked. Allow popups for SafetyFlow to export.');
          return;
        }
        win.document.open();
        win.document.write(html);
        win.document.close();
        win.focus();
        win.print();
      } catch (err) {
        console.error('Print/export error', err);
        window.alert(
          'There was a problem exporting this training. Try again.',
        );
      }
    } else {
      Alert.alert(
        'SafetyFlow',
        'Export / print is available from the SafetyFlow web dashboard.',
      );
    }
  };

  const handleOpenRoster = (meeting: SavedTraining) => {
    if (!unitId || !meeting.meetingDate || !meeting.trainingId) {
      const msg =
        'This training is missing a date or primary topic ID, so the digital roster cannot be opened.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return;
    }

    const meetingKey = buildMeetingKey(
      unitId,
      meeting.meetingDate,
      meeting.trainingId,
    );

    const meetingDisplayDate = formatDisplayDate(meeting.meetingDate);

    navigation.navigate('TrainingRoster', {
      meetingKey,
      unitId,
      meetingDate: meeting.meetingDate,
      meetingDisplayDate,
      primaryTitle: meeting.trainingTitle || 'Safety topic',
      secondaryTitle: meeting.secondaryTrainingTitle || null,
    });
  };

  const noUnitMessage = !unitId;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top bar */}
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
          >
            <Ionicons
              name="chevron-back"
              size={18}
              color="#E5E7EB"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.backText}>Back to project</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Saved trainings</Text>
          <View style={{ width: 80 }} />
        </View>

        {/* Search bar */}
        <View style={styles.searchCard}>
          <View style={styles.searchRow}>
            <Ionicons
              name="search-outline"
              size={16}
              color="#6B7280"
              style={{ marginRight: 6 }}
            />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Search by project, topic, instructor, or job #"
              placeholderTextColor="#6B7280"
              editable={!noUnitMessage}
            />
          </View>
        </View>

        {noUnitMessage ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Project not specified</Text>
            <Text style={styles.emptySubtitle}>
              Open Saved Trainings from a specific project to view its training history and export rosters.
            </Text>
          </View>
        ) : loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#E5E7EB" />
            <Text style={styles.loadingText}>
              Loading saved trainings…
            </Text>
          </View>
        ) : filteredTrainings.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No saved trainings yet</Text>
            <Text style={styles.emptySubtitle}>
              Once you save weekly safety trainings for this project, they will appear here for quick export and printing.
            </Text>
          </View>
        ) : (
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {filteredTrainings.map((m) => {
              const attendeeCount = m.attendees?.length ?? 0;
              const expected = m.expectedAttendeeCount ?? null;
              const primaryTitle = m.trainingTitle || 'Primary topic not set';
              const secondaryTitle =
                m.secondaryTrainingTitle || 'No secondary topic selected';

              const canOpenRoster =
                !!unitId && !!m.meetingDate && !!m.trainingId;

              return (
                <View key={m.id} style={styles.card}>
                  <View style={styles.cardHeaderRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cardTitle}>
                        {formatDisplayDate(m.meetingDate)}
                      </Text>
                      <Text style={styles.cardSubtitle}>
                        {getFocusLabel(m.safetyFocus)} · {primaryTitle}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.exportButton}
                      onPress={() => handleExport(m)}
                    >
                      <Ionicons
                        name="print-outline"
                        size={16}
                        color="#E5E7EB"
                        style={{ marginRight: 4 }}
                      />
                      <Text style={styles.exportButtonText}>
                        Export / Print
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {m.unitName && (
                    <Text style={styles.metaText}>
                      Project: {m.unitName}
                    </Text>
                  )}
                  {m.jobNumber && (
                    <Text style={styles.metaText}>
                      Job #: {m.jobNumber}
                    </Text>
                  )}
                  {m.ledByName && (
                    <Text style={styles.metaText}>
                      Instructor: {m.ledByName}
                    </Text>
                  )}
                  {m.location && (
                    <Text style={styles.metaText}>
                      Location: {m.location}
                    </Text>
                  )}
                  {m.weather && (
                    <Text style={styles.metaText}>
                      Weather: {m.weather}
                    </Text>
                  )}
                  <Text style={styles.metaText}>
                    Primary topic: {primaryTitle}
                  </Text>
                  <Text style={styles.metaText}>
                    Secondary topic: {secondaryTitle}
                  </Text>

                  <View style={styles.rosterRow}>
                    <Ionicons
                      name="people-outline"
                      size={14}
                      color="#9CA3AF"
                      style={{ marginRight: 4 }}
                    />
                    <Text style={styles.rosterText}>
                      Roster: {attendeeCount}{' '}
                      {expected
                        ? `/ ${expected} expected`
                        : 'signed in'}
                    </Text>
                  </View>

                  <View style={styles.rosterLinkRow}>
                    <TouchableOpacity
                      disabled={!canOpenRoster}
                      onPress={() => handleOpenRoster(m)}
                    >
                      <Text
                        style={[
                          styles.rosterLinkText,
                          !canOpenRoster && { opacity: 0.5 },
                        ]}
                      >
                        Open digital roster →
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {m.notes ? (
                    <Text
                      numberOfLines={2}
                      style={styles.notesPreview}
                    >
                      Notes: {m.notes}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#020617' },
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  screenTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E5E7EB',
  },
  searchCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: '#F9FAFB',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  loadingText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  emptyContainer: {
    marginTop: 40,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  exportButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  metaText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  rosterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rosterText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  rosterLinkRow: {
    marginTop: 4,
  },
  rosterLinkText: {
    fontSize: 11,
    color: '#A5B4FC',
    fontWeight: '500',
  },
  notesPreview: {
    fontSize: 11,
    color: '#D1D5DB',
    marginTop: 6,
  },
});

export default SavedTrainingsScreen;
