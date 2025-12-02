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
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type OrientationRoute = RouteProp<RootStackParamList, 'Orientation'>;

interface SectionRow {
  id: string;
  title: string;
  description: string;
  initials: string;
}

const OrientationScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<OrientationRoute>();

  const initialParams = route.params || {};
  const [orientationId, setOrientationId] = useState<string | undefined>(
    initialParams.orientationId,
  );
  const unitId = initialParams.unitId;
  const unitName = initialParams.unitName || 'Project';

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [companyName, setCompanyName] = useState('');
  const [date, setDate] = useState('');
  const [supervisorName, setSupervisorName] = useState('');
  const [focusArea, setFocusArea] = useState('Jobsite orientation');

  const [jobNumber, setJobNumber] = useState('');
  const [jobAddressLine1, setJobAddressLine1] = useState('');
  const [jobCity, setJobCity] = useState('');
  const [jobState, setJobState] = useState('');
  const [jobZip, setJobZip] = useState('');
  const [jobContactName, setJobContactName] = useState('');
  const [jobContactPhone, setJobContactPhone] = useState('');

  const [sections, setSections] = useState<SectionRow[]>([]);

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

        if (!orientationId) {
          // New record: default date + one blank section
          const today = new Date();
          setDate(today.toISOString().slice(0, 10));
          setSections([
            {
              id: 'section-1',
              title: '',
              description: '',
              initials: '',
            },
          ]);
          setLoading(false);
          return;
        }

        const refDoc = doc(db, 'orientations', orientationId);
        const snap = await getDoc(refDoc);
        if (!snap.exists()) {
          // Treat as new if missing
          const today = new Date();
          setDate(today.toISOString().slice(0, 10));
          setSections([
            {
              id: 'section-1',
              title: '',
              description: '',
              initials: '',
            },
          ]);
          setLoading(false);
          return;
        }

        const data: any = snap.data();

        setCompanyName(data.companyName || '');
        setDate(
          typeof data.date === 'string' && data.date.trim().length > 0
            ? data.date
            : (data.createdAt &&
                typeof data.createdAt.toDate === 'function'
                ? (data.createdAt.toDate() as Date).toISOString().slice(0, 10)
                : ''),
        );
        setSupervisorName(data.supervisorName || '');
        setFocusArea(data.focusArea || 'Jobsite orientation');

        setJobNumber(data.jobNumber || '');
        setJobAddressLine1(data.jobAddressLine1 || '');
        setJobCity(data.jobCity || '');
        setJobState(data.jobState || '');
        setJobZip(data.jobZip || '');
        setJobContactName(data.jobContactName || '');
        setJobContactPhone(data.jobContactPhone || '');

        const loadedSections = Array.isArray(data.sections)
          ? data.sections
          : [];

        const mapped: SectionRow[] = loadedSections.map((s: any, index: number) => ({
          id:
            typeof s.id === 'string' && s.id.trim().length > 0
              ? s.id
              : `section-${index + 1}`,
          title: typeof s.title === 'string' ? s.title : '',
          description:
            typeof s.description === 'string' ? s.description : '',
          initials:
            typeof s.initials === 'string' ? s.initials : '',
        }));

        setSections(
          mapped.length > 0
            ? mapped
            : [
                {
                  id: 'section-1',
                  title: '',
                  description: '',
                  initials: '',
                },
              ],
        );
      } catch (err) {
        console.error('Error loading orientation', err);
        setError('Could not load this orientation. Check your connection or Firestore rules.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [orientationId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (unitId) {
      navigation.navigate('ProjectDetail', { unitId, unitName });
    } else {
      navigation.navigate('Units');
    }
  };

  const updateSectionField = (
    id: string,
    field: keyof SectionRow,
    value: string,
  ) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              [field]: value,
            }
          : s,
      ),
    );
  };

  const handleAddSection = () => {
    const id =
      'section-' +
      Date.now().toString() +
      '-' +
      Math.floor(Math.random() * 100000).toString();
    setSections((prev) => [
      ...prev,
      {
        id,
        title: '',
        description: '',
        initials: '',
      },
    ]);
  };

  const handleDeleteSection = (id: string) => {
    const doDelete = () => {
      setSections((prev) => prev.filter((s) => s.id !== id));
    };

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const ok = window.confirm(
        'Delete this orientation section? This cannot be undone.',
      );
      if (ok) {
        doDelete();
      }
    } else {
      Alert.alert(
        'Delete section?',
        'This will permanently remove this section from the orientation.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: doDelete,
          },
        ],
      );
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);

      if (!unitId) {
        showAlert(
          'Project not set',
          'This orientation must be linked to a project. Open this screen from a specific project.',
        );
        return;
      }

      const cleanSections = sections
        .map((s) => ({
          id: s.id,
          title: s.title.trim(),
          description: s.description.trim(),
          initials: s.initials.trim(),
        }))
        // keep at least one section, but drop purely empty extras
        .filter(
          (s) =>
            s.title.length > 0 ||
            s.description.length > 0 ||
            s.initials.length > 0,
        );

      const payload: any = {
        unitId,
        unitName,
        companyName: companyName.trim() || null,
        date: date.trim() || null,
        supervisorName: supervisorName.trim() || null,
        focusArea: focusArea.trim() || 'Jobsite orientation',
        jobNumber: jobNumber.trim() || null,
        jobAddressLine1: jobAddressLine1.trim() || null,
        jobCity: jobCity.trim() || null,
        jobState: jobState.trim() || null,
        jobZip: jobZip.trim() || null,
        jobContactName: jobContactName.trim() || null,
        jobContactPhone: jobContactPhone.trim() || null,
        sections: cleanSections,
        updatedAt: serverTimestamp(),
      };

      if (orientationId) {
        const ref = doc(db, 'orientations', orientationId);
        await setDoc(
          ref,
          {
            ...payload,
          },
          { merge: true },
        );
      } else {
        const ref = await addDoc(collection(db, 'orientations'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        setOrientationId(ref.id);
      }

      showAlert(
        'Orientation saved',
        'Jobsite orientation details have been saved.',
      );
    } catch (err) {
      console.error('Error saving orientation', err);
      setError('Could not save orientation. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleOpenRoster = () => {
    if (!orientationId) {
      showAlert(
        'Save required',
        'Save the orientation first so we can link a sign-in roster to it.',
      );
      return;
    }

    navigation.navigate('OrientationRoster', {
      orientationId,
      unitId,
      unitName,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons
              name="chevron-back"
              size={18}
              color="#E5E7EB"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.backText}>Back to project</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Jobsite safety orientation</Text>
          {loading && (
            <ActivityIndicator size="small" color="#E5E7EB" />
          )}
        </View>

        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {loading ? (
          <View style={styles.loadingCenter}>
            <ActivityIndicator size="small" color="#E5E7EB" />
            <Text style={styles.loadingText}>Loading orientation…</Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header card */}
            <View style={styles.card}>
              <Text style={styles.cardLabel}>Project</Text>
              <Text style={styles.cardProjectName}>{unitName}</Text>

              <View style={styles.fieldRow}>
                <Text style={styles.fieldLabel}>Company name</Text>
                <TextInput
                  style={styles.input}
                  value={companyName}
                  onChangeText={setCompanyName}
                  placeholder="Your company"
                  placeholderTextColor="#4B5563"
                />
              </View>

              <View style={styles.fieldRowInline}>
                <View style={styles.fieldInlineHalf}>
                  <Text style={styles.fieldLabel}>Orientation date</Text>
                  <TextInput
                    style={styles.input}
                    value={date}
                    onChangeText={setDate}
                    placeholder="YYYY-MM-DD"
                    placeholderTextColor="#4B5563"
                  />
                </View>
                <View style={styles.fieldInlineHalf}>
                  <Text style={styles.fieldLabel}>Supervisor / lead</Text>
                  <TextInput
                    style={styles.input}
                    value={supervisorName}
                    onChangeText={setSupervisorName}
                    placeholder="Name"
                    placeholderTextColor="#4B5563"
                  />
                </View>
              </View>

              <View style={styles.fieldRow}>
                <Text style={styles.fieldLabel}>Orientation focus</Text>
                <TextInput
                  style={styles.input}
                  value={focusArea}
                  onChangeText={setFocusArea}
                  placeholder="Jobsite orientation"
                  placeholderTextColor="#4B5563"
                />
              </View>

              <View style={styles.fieldRowInline}>
                <View style={styles.fieldInlineHalf}>
                  <Text style={styles.fieldLabel}>Job number</Text>
                  <TextInput
                    style={styles.input}
                    value={jobNumber}
                    onChangeText={setJobNumber}
                    placeholder="Job #"
                    placeholderTextColor="#4B5563"
                  />
                </View>
                <View style={styles.fieldInlineHalf}>
                  <Text style={styles.fieldLabel}>Site contact</Text>
                  <TextInput
                    style={styles.input}
                    value={jobContactName}
                    onChangeText={setJobContactName}
                    placeholder="Contact name"
                    placeholderTextColor="#4B5563"
                  />
                </View>
              </View>

              <View style={styles.fieldRowInline}>
                <View style={styles.fieldInlineHalf}>
                  <Text style={styles.fieldLabel}>Contact phone</Text>
                  <TextInput
                    style={styles.input}
                    value={jobContactPhone}
                    onChangeText={setJobContactPhone}
                    placeholder="(555) 555-5555"
                    placeholderTextColor="#4B5563"
                    keyboardType="phone-pad"
                  />
                </View>
                <View style={styles.fieldInlineHalf} />
              </View>

              <View style={styles.fieldRow}>
                <Text style={styles.fieldLabel}>Job address</Text>
                <TextInput
                  style={styles.input}
                  value={jobAddressLine1}
                  onChangeText={setJobAddressLine1}
                  placeholder="Street"
                  placeholderTextColor="#4B5563"
                />
              </View>

              <View style={styles.fieldRowInline}>
                <View style={styles.fieldInlineThird}>
                  <Text style={styles.fieldLabel}>City</Text>
                  <TextInput
                    style={styles.input}
                    value={jobCity}
                    onChangeText={setJobCity}
                    placeholder="City"
                    placeholderTextColor="#4B5563"
                  />
                </View>
                <View style={styles.fieldInlineThirdSmall}>
                  <Text style={styles.fieldLabel}>State</Text>
                  <TextInput
                    style={styles.input}
                    value={jobState}
                    onChangeText={setJobState}
                    placeholder="NC"
                    placeholderTextColor="#4B5563"
                  />
                </View>
                <View style={styles.fieldInlineThird}>
                  <Text style={styles.fieldLabel}>ZIP</Text>
                  <TextInput
                    style={styles.input}
                    value={jobZip}
                    onChangeText={setJobZip}
                    placeholder="00000"
                    placeholderTextColor="#4B5563"
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>

            {/* Sections */}
            <View style={styles.sectionsHeaderRow}>
              <Text style={styles.sectionsTitle}>
                Orientation sections / topics
              </Text>
              <TouchableOpacity
                style={styles.addSectionButton}
                onPress={handleAddSection}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={16}
                  color="#A7F3D0"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.addSectionText}>Add section</Text>
              </TouchableOpacity>
            </View>

            {sections.map((section, index) => (
              <View key={section.id} style={styles.sectionCard}>
                <View style={styles.sectionHeaderRow}>
                  <Text style={styles.sectionIndex}>
                    {index + 1}.
                  </Text>
                  <TextInput
                    style={styles.sectionTitleInput}
                    value={section.title}
                    onChangeText={(v) =>
                      updateSectionField(section.id, 'title', v)
                    }
                    placeholder="Section / topic title"
                    placeholderTextColor="#6B7280"
                  />
                </View>

                <TextInput
                  style={styles.sectionDescriptionInput}
                  value={section.description}
                  onChangeText={(v) =>
                    updateSectionField(section.id, 'description', v)
                  }
                  placeholder="Key safety points covered in this section…"
                  placeholderTextColor="#6B7280"
                  multiline
                  textAlignVertical="top"
                />

                <View style={styles.sectionInitialsRow}>
                  <Text style={styles.sectionInitialsLabel}>Initials</Text>
                  <TextInput
                    style={styles.sectionInitialsInput}
                    value={section.initials}
                    onChangeText={(v) =>
                      updateSectionField(section.id, 'initials', v)
                    }
                    placeholder="AB"
                    placeholderTextColor="#6B7280"
                    maxLength={4}
                    autoCapitalize="characters"
                  />
                </View>

                <View style={styles.sectionFooterRow}>
                  <TouchableOpacity
                    style={styles.sectionDeleteButton}
                    onPress={() => handleDeleteSection(section.id)}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={14}
                      color="#FCA5A5"
                      style={{ marginRight: 4 }}
                    />
                    <Text style={styles.sectionDeleteText}>Delete section</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View style={styles.rosterRow}>
              <TouchableOpacity
                style={styles.rosterButton}
                onPress={handleOpenRoster}
              >
                <Ionicons
                  name="people-outline"
                  size={16}
                  color="#A7F3D0"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.rosterButtonText}>
                  View sign-in roster (names & initials)
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footerSpacer} />
          </ScrollView>
        )}

        {/* Save button */}
        <View style={styles.footerRow}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && { opacity: 0.7 },
            ]}
            onPress={handleSave}
            disabled={saving || loading}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#022C22" />
            ) : (
              <Text style={styles.saveButtonText}>Save orientation</Text>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  screenTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F9FAFB',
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
  scroll: {
    flex: 1,
    marginTop: 4,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  cardLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  cardProjectName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 6,
  },
  fieldRow: {
    marginTop: 6,
  },
  fieldRowInline: {
    marginTop: 6,
    flexDirection: 'row',
    gap: 8,
  },
  fieldInlineHalf: {
    flex: 1,
  },
  fieldInlineThird: {
    flex: 1,
  },
  fieldInlineThirdSmall: {
    flex: 0.6,
  },
  fieldLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
  },
  sectionsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 4,
  },
  sectionsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  addSectionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#16A34A',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  addSectionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#A7F3D0',
  },
  sectionCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionIndex: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
    marginRight: 6,
  },
  sectionTitleInput: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
  },
  sectionDescriptionInput: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
    minHeight: 60,
  },
  sectionInitialsRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionInitialsLabel: {
    fontSize: 11,
    color: '#E5E7EB',
    marginRight: 8,
  },
  sectionInitialsInput: {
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
  sectionFooterRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  sectionDeleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7F1D1D',
    backgroundColor: '#111827',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  sectionDeleteText: {
    fontSize: 11,
    color: '#FCA5A5',
  },
  rosterRow: {
    marginTop: 10,
    marginBottom: 4,
  },
  rosterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    backgroundColor: '#020617',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  rosterButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#A7F3D0',
  },
  footerSpacer: {
    height: 12,
  },
  footerRow: {
    marginTop: 6,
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

export default OrientationScreen;
