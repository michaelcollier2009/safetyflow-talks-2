import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Platform,
  Linking,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type EmployeeDetailRoute = RouteProp<RootStackParamList, 'EmployeeDetail'>;

type CredentialType = 'Certification' | 'Training' | 'Medical';

interface Credential {
  id: string;
  employeeId: string;
  type: CredentialType;
  title: string;
  notes?: string;
  issuedOn?: string;
  expiresOn?: string;
  notifyDaysBefore?: number | null;
  createdAt?: Date | null;
  proofUrl?: string | null;
}

function formatDateInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  const len = digits.length;
  if (len <= 4) return digits;
  if (len <= 6) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
}

const EmployeeDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<EmployeeDetailRoute>();
  const { employeeId, name } = route.params;

  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [addLoading, setAddLoading] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [credType, setCredType] = useState<CredentialType>('Certification');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [issuedOn, setIssuedOn] = useState('');
  const [expiresOn, setExpiresOn] = useState('');
  const [notifyDaysBefore, setNotifyDaysBefore] = useState('30');

  useEffect(() => {
    setLoading(true);
    setError(null);

    const q = query(
      collection(db, 'employeeCredentials'),
      where('employeeId', '==', employeeId),
    );

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        let list: Credential[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as any;
          let notify: number | null = null;

          if (typeof data.notifyDaysBefore === 'number') {
            notify = Number.isFinite(data.notifyDaysBefore)
              ? data.notifyDaysBefore
              : null;
          }

          return {
            id: docSnap.id,
            employeeId: data.employeeId,
            type: (data.type ?? 'Certification') as CredentialType,
            title: data.title ?? '',
            notes: data.notes ?? '',
            issuedOn: data.issuedOn ?? '',
            expiresOn: data.expiresOn ?? '',
            notifyDaysBefore: notify,
            createdAt: data.createdAt?.toDate?.() ?? null,
            proofUrl: data.proofUrl ?? null,
          };
        });

        list = list.sort((a, b) => {
          const aTime = a.createdAt?.getTime?.() ?? 0;
          const bTime = b.createdAt?.getTime?.() ?? 0;
          return bTime - aTime;
        });

        setCredentials(list);
        setLoading(false);
      },
      (err) => {
        console.error('employeeCredentials onSnapshot error:', err);
        setError(
          "We couldn’t load this person’s credentials. Check your connection or Firestore rules.",
        );
        setLoading(false);
      },
    );

    return () => unsub();
  }, [employeeId]);

  const handleAddCredential = async () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const issued = issuedOn.trim();
    const expires = expiresOn.trim();

    const finalIssued = issued.length === 10 ? issued : null;
    const finalExpires = expires.length === 10 ? expires : null;

    const notifyRaw = notifyDaysBefore.trim();
    let notifyValue: number | null = null;
    if (notifyRaw) {
      const parsed = Number(notifyRaw);
      notifyValue =
        Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : null;
    }

    try {
      setAddLoading(true);
      setError(null);

      await addDoc(collection(db, 'employeeCredentials'), {
        employeeId,
        type: credType,
        title: trimmedTitle,
        notes: notes.trim() || null,
        issuedOn: finalIssued,
        expiresOn: finalExpires,
        notifyDaysBefore: notifyValue,
        proofUrl: null,
        createdAt: serverTimestamp(),
      });

      setTitle('');
      setNotes('');
      setIssuedOn('');
      setExpiresOn('');
      setNotifyDaysBefore('30');
    } catch (err) {
      console.error('add credential error:', err);
      setError('Could not add this credential. Please try again.');
    } finally {
      setAddLoading(false);
    }
  };

  const handleUploadProof = async (cred: Credential) => {
    try {
      setUploadingId(cred.id);
      setError(null);

      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.status !== 'granted') {
        Alert.alert(
          'SafetyFlow',
          'Media library permission is required to upload proof.',
        );
        setUploadingId(null);
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        quality: 0.7,
      });

      if (result.canceled) {
        setUploadingId(null);
        return;
      }

      const asset = result.assets && result.assets[0];
      if (!asset || !asset.uri) {
        setUploadingId(null);
        return;
      }

      const credRef = doc(db, 'employeeCredentials', cred.id);
      await updateDoc(credRef, {
        proofUrl: asset.uri,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('upload proof error:', err);
      setError(
        'Could not upload this proof file. Check your connection and try again.',
      );
    } finally {
      setUploadingId(null);
    }
  };

  const handleOpenProof = (url: string | null | undefined) => {
    if (!url) return;
    Linking.openURL(url).catch((err) =>
      console.error('open proof url error:', err),
    );
  };

  const handleDeleteCredential = (cred: Credential) => {
    const doDelete = async () => {
      try {
        setDeletingId(cred.id);
        setError(null);
        const refDoc = doc(db, 'employeeCredentials', cred.id);
        await deleteDoc(refDoc);
      } catch (err) {
        console.error('delete credential error:', err);
        setError('Could not delete this credential. Please try again.');
      } finally {
        setDeletingId(null);
      }
    };

    if (Platform.OS === 'web') {
      const ok = window.confirm(
        'Delete this credential? This cannot be undone.',
      );
      if (ok) {
        void doDelete();
      }
    } else {
      Alert.alert(
        'Delete credential?',
        'This will permanently remove this certification / training record.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              void doDelete();
            },
          },
        ],
      );
    }
  };

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Employees');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <View style={styles.topRow}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons
                name="chevron-back"
                size={18}
                color="#e5e7eb"
                style={{ marginRight: 4 }}
              />
              <Text style={styles.backText}>Back to personnel</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 32 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.heading}>{name}</Text>
            <Text style={styles.subheading}>
              Certifications, trainings, and medical cards for this worker. Keep
              these updated so they can pull proof fast when an owner,
              inspector, or superintendent asks for it.
            </Text>

            <View style={styles.formCard}>
              <Text style={styles.sectionTitle}>Add credential / training</Text>

              <Text style={styles.label}>Type</Text>
              <View style={styles.typeRow}>
                <TouchableOpacity
                  style={[
                    styles.typeChip,
                    credType === 'Certification' && styles.typeChipActive,
                  ]}
                  onPress={() => setCredType('Certification')}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      credType === 'Certification' &&
                        styles.typeChipTextActive,
                    ]}
                  >
                    Certification
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeChip,
                    credType === 'Training' && styles.typeChipActive,
                  ]}
                  onPress={() => setCredType('Training')}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      credType === 'Training' && styles.typeChipTextActive,
                    ]}
                  >
                    Training
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeChip,
                    credType === 'Medical' && styles.typeChipActive,
                  ]}
                  onPress={() => setCredType('Medical')}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      credType === 'Medical' && styles.typeChipTextActive,
                    ]}
                  >
                    Medical
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.label, { marginTop: 8 }]}>Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., NCCCO Crane Operator, Respirator Fit Test"
                placeholderTextColor="#64748b"
                style={styles.input}
              />

              <Text style={[styles.label, { marginTop: 8 }]}>
                Notes (optional)
              </Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Restrictions, class type, or quick description"
                placeholderTextColor="#64748b"
                style={[styles.input, { height: 60 }]}
                multiline
              />

              <View style={styles.datesRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Issued on (YYYY-MM-DD)</Text>
                  <TextInput
                    value={issuedOn}
                    onChangeText={(v) => setIssuedOn(formatDateInput(v))}
                    placeholder="2025-01-10"
                    placeholderTextColor="#64748b"
                    style={styles.input}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Expires on (YYYY-MM-DD)</Text>
                  <TextInput
                    value={expiresOn}
                    onChangeText={(v) => setExpiresOn(formatDateInput(v))}
                    placeholder="2026-01-10"
                    placeholderTextColor="#64748b"
                    style={styles.input}
                  />
                </View>
              </View>

              <Text style={[styles.label, { marginTop: 8 }]}>
                Reminder (days before expiry)
              </Text>
              <TextInput
                value={notifyDaysBefore}
                onChangeText={setNotifyDaysBefore}
                placeholder="30"
                placeholderTextColor="#64748b"
                keyboardType="numeric"
                style={styles.input}
              />

              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  addLoading && styles.primaryButtonDisabled,
                ]}
                onPress={handleAddCredential}
                disabled={addLoading}
              >
                <Text style={styles.primaryButtonText}>
                  {addLoading ? 'Saving…' : 'Add credential'}
                </Text>
              </TouchableOpacity>
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}

            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Credentials & trainings</Text>
              {loading && (
                <ActivityIndicator size="small" color="#0ea5e9" />
              )}
            </View>

            {loading ? null : credentials.length === 0 ? (
              <Text style={styles.emptyText}>
                No credentials logged yet. Add crane cards, OSHA trainings,
                medical clearances, and more here.
              </Text>
            ) : (
              credentials.map((item) => (
                <View key={item.id} style={styles.credCard}>
                  <Text style={styles.credTitle}>{item.title}</Text>
                  <Text style={styles.credType}>{item.type}</Text>
                  {item.issuedOn || item.expiresOn ? (
                    <Text style={styles.credDates}>
                      {item.issuedOn ? `Issued: ${item.issuedOn}` : ''}
                      {item.issuedOn && item.expiresOn ? '  •  ' : ''}
                      {item.expiresOn ? `Expires: ${item.expiresOn}` : ''}
                    </Text>
                  ) : null}
                  {item.notes ? (
                    <Text style={styles.credNotes}>{item.notes}</Text>
                  ) : null}
                  {item.notifyDaysBefore ? (
                    <Text style={styles.credReminder}>
                      Reminder: {item.notifyDaysBefore} days before expiry
                    </Text>
                  ) : null}
                  {item.proofUrl ? (
                    <TouchableOpacity
                      onPress={() => handleOpenProof(item.proofUrl)}
                    >
                      <Text style={styles.credProofText}>
                        View uploaded proof
                      </Text>
                    </TouchableOpacity>
                  ) : null}

                  <View style={styles.credActionsRow}>
                    <TouchableOpacity
                      style={[
                        styles.credActionButton,
                        uploadingId === item.id && { opacity: 0.7 },
                      ]}
                      onPress={() => handleUploadProof(item)}
                      disabled={uploadingId === item.id}
                    >
                      {uploadingId === item.id ? (
                        <ActivityIndicator
                          size="small"
                          color="#e5e7eb"
                        />
                      ) : (
                        <>
                          <Ionicons
                            name="cloud-upload-outline"
                            size={14}
                            color="#e5e7eb"
                            style={{ marginRight: 4 }}
                          />
                          <Text style={styles.credActionText}>
                            Upload file / photo
                          </Text>
                        </>
                      )}
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.credActionButton,
                        styles.credDeleteButton,
                        deletingId === item.id && { opacity: 0.7 },
                      ]}
                      onPress={() => handleDeleteCredential(item)}
                      disabled={deletingId === item.id}
                    >
                      {deletingId === item.id ? (
                        <ActivityIndicator
                          size="small"
                          color="#fecaca"
                        />
                      ) : (
                        <>
                          <Ionicons
                            name="trash-outline"
                            size={14}
                            color="#fecaca"
                            style={{ marginRight: 4 }}
                          />
                          <Text style={styles.credDeleteText}>
                            Remove credential
                          </Text>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    color: '#e5e7eb',
    fontSize: 12,
  },
  heading: {
    color: '#e5e7eb',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  subheading: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 16,
  },
  formCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#020617',
  },
  sectionTitle: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  label: {
    color: '#cbd5f5',
    fontSize: 11,
    marginBottom: 4,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#e5e7eb',
    fontSize: 13,
    backgroundColor: '#020617',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  typeChip: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1f2937',
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#020617',
    alignItems: 'center',
  },
  typeChipActive: {
    borderColor: '#0ea5e9',
    backgroundColor: '#0b1120',
  },
  typeChipText: {
    color: '#e5e7eb',
    fontSize: 11,
  },
  typeChipTextActive: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
  datesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  primaryButton: {
    marginTop: 10,
    borderRadius: 16,
    backgroundColor: '#0ea5e9',
    paddingVertical: 10,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#020617',
    fontSize: 13,
    fontWeight: '600',
  },
  errorText: {
    marginBottom: 8,
    color: '#f97373',
    fontSize: 11,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  listTitle: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '500',
  },
  credCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#020617',
  },
  credTitle: {
    color: '#e5e7eb',
    fontSize: 14,
    fontWeight: '500',
  },
  credType: {
    marginTop: 2,
    color: '#a5b4fc',
    fontSize: 12,
  },
  credDates: {
    marginTop: 2,
    color: '#94a3b8',
    fontSize: 11,
  },
  credNotes: {
    marginTop: 4,
    color: '#cbd5f5',
    fontSize: 11,
  },
  credReminder: {
    marginTop: 4,
    color: '#facc15',
    fontSize: 11,
  },
  credProofText: {
    marginTop: 4,
    color: '#38bdf8',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  credActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 8,
    marginTop: 12,
  },
  credActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  credActionText: {
    color: '#e5e7eb',
    fontSize: 11,
  },
  credDeleteButton: {
    borderColor: '#7f1d1d',
    backgroundColor: '#111827',
  },
  credDeleteText: {
    color: '#fecaca',
    fontSize: 11,
  },
  emptyText: {
    marginTop: 16,
    color: '#64748b',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default EmployeeDetailScreen;
