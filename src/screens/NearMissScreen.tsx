import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type NearMissNav = NativeStackNavigationProp<
  RootStackParamList,
  'NearMiss'
>;
type NearMissRoute = RouteProp<RootStackParamList, 'NearMiss'>;

const STRINGS = {
  en: {
    backToProject: 'Back to project',
    title: 'Near miss / close call',
    subtitle:
      'Capture what almost went wrong so your crew does not have to learn the hard way.',
    projectLabel: 'Project / unit',
    descriptionLabel: 'What happened (or almost happened)?',
    descriptionPlaceholder:
      'Describe the task, conditions, and what almost went wrong.',
    locationLabel: 'Exact location / area',
    locationPlaceholder: 'e.g. East stair tower, Level 2',
    actionLabel: 'Corrective action taken',
    actionPlaceholder:
      'What was changed, fixed, or put in place to prevent this from happening again?',
    severityLabel: 'Potential severity',
    severityLow: 'Low',
    severityMed: 'Medium',
    severityHigh: 'High',
    recordableLabel: 'Could this have been recordable?',
    recordableYes: 'Possibly recordable',
    recordableNo: 'Not likely recordable',
    saveButton: 'Save near miss',
    saving: 'Saving…',
    missingRequiredTitle: 'Missing details',
    missingRequiredBody:
      'Describe the near miss and the corrective action taken.',
    savedTitle: 'Saved',
    savedBody:
      'Near miss has been saved to this project’s safety history.',
  },
  es: {
    backToProject: 'Volver al proyecto',
    title: 'Casi incidente / cuasi accidente',
    subtitle:
      'Registra lo que casi salió mal para que tu cuadrilla no tenga que aprender a la mala.',
    projectLabel: 'Proyecto / unidad',
    descriptionLabel: '¿Qué pasó (o casi pasó)?',
    descriptionPlaceholder:
      'Describe la tarea, condiciones y lo que casi salió mal.',
    locationLabel: 'Ubicación exacta / área',
    locationPlaceholder: 'ej. Torre de escaleras Este, Nivel 2',
    actionLabel: 'Acción correctiva tomada',
    actionPlaceholder:
      '¿Qué se cambió, corrigió o implementó para prevenir que ocurra de nuevo?',
    severityLabel: 'Severidad potencial',
    severityLow: 'Baja',
    severityMed: 'Media',
    severityHigh: 'Alta',
    recordableLabel: '¿Pudo haber sido registrable?',
    recordableYes: 'Posiblemente registrable',
    recordableNo: 'Probablemente no registrable',
    saveButton: 'Guardar casi incidente',
    saving: 'Guardando…',
    missingRequiredTitle: 'Faltan datos',
    missingRequiredBody:
      'Describe el casi incidente y la acción correctiva tomada.',
    savedTitle: 'Guardado',
    savedBody:
      'El casi incidente se guardó en el historial de seguridad del proyecto.',
  },
} as const;

const NearMissScreen: React.FC = () => {
  const navigation = useNavigation<NearMissNav>();
  const route = useRoute<NearMissRoute>();

  const { unitId, unitName } = route.params;

  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [correctiveAction, setCorrectiveAction] = useState('');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>(
    'medium',
  );
  const [recordable, setRecordable] = useState<'yes' | 'no' | null>(null);
  const [saving, setSaving] = useState(false);

  // For now, default language to EN; later we can pull from preferences if needed
  const t = STRINGS.en;

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSave = async () => {
    if (!description.trim() || !correctiveAction.trim()) {
      const title = t.missingRequiredTitle;
      const body = t.missingRequiredBody;

      if (Platform.OS === 'web') {
        window.alert(`${title}\n\n${body}`);
      } else {
        Alert.alert(title, body);
      }
      return;
    }

    try {
      setSaving(true);
      const ref = collection(db, 'nearMissReports');
      await addDoc(ref, {
        unitId,
        unitName: unitName ?? null,
        description: description.trim(),
        location: location.trim() || null,
        correctiveAction: correctiveAction.trim(),
        severity,
        recordable: recordable,
        createdAt: serverTimestamp(),
        status: 'Open',
      });

      const title = t.savedTitle;
      const body = t.savedBody;
      if (Platform.OS === 'web') {
        window.alert(`${title}\n\n${body}`);
      } else {
        Alert.alert(title, body);
      }

      navigation.goBack();
    } catch (err) {
      console.error('Error saving near miss', err);
      if (Platform.OS === 'web') {
        window.alert('Error saving near miss. Try again.');
      } else {
        Alert.alert(
          'Error',
          'Error saving near miss. Try again.',
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const renderSeverityChip = (
    key: 'low' | 'medium' | 'high',
    label: string,
  ) => {
    const active = severity === key;
    return (
      <TouchableOpacity
        onPress={() => setSeverity(key)}
        style={[styles.chip, active && styles.chipActive]}
      >
        <Text
          style={[styles.chipText, active && styles.chipTextActive]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderRecordableChip = (key: 'yes' | 'no', label: string) => {
    const active = recordable === key;
    return (
      <TouchableOpacity
        onPress={() => setRecordable(key)}
        style={[styles.chip, active && styles.chipActive]}
      >
        <Text
          style={[styles.chipText, active && styles.chipTextActive]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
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
            <Text style={styles.backText}>{t.backToProject}</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>{t.title}</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t.subtitle}</Text>
          <Text style={styles.metaText}>
            {t.projectLabel}:{' '}
            <Text style={styles.projectNameText}>
              {unitName ?? unitId}
            </Text>
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>{t.descriptionLabel}</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder={t.descriptionPlaceholder}
            placeholderTextColor="#6B7280"
            multiline
          />

          <Text style={[styles.label, { marginTop: 12 }]}>
            {t.locationLabel}
          </Text>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder={t.locationPlaceholder}
            placeholderTextColor="#6B7280"
          />

          <Text style={[styles.label, { marginTop: 12 }]}>
            {t.actionLabel}
          </Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={correctiveAction}
            onChangeText={setCorrectiveAction}
            placeholder={t.actionPlaceholder}
            placeholderTextColor="#6B7280"
            multiline
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>{t.severityLabel}</Text>
          <View style={styles.chipRow}>
            {renderSeverityChip('low', t.severityLow)}
            {renderSeverityChip('medium', t.severityMed)}
            {renderSeverityChip('high', t.severityHigh)}
          </View>

          <Text style={[styles.label, { marginTop: 12 }]}>
            {t.recordableLabel}
          </Text>
          <View style={styles.chipRow}>
            {renderRecordableChip('yes', t.recordableYes)}
            {renderRecordableChip('no', t.recordableNo)}
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#022C22" />
          ) : (
            <Text style={styles.primaryButtonText}>
              {t.saveButton}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#020617' },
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
  cardTitle: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  metaText: {
    color: '#9ca3af',
    fontSize: 11,
  },
  projectNameText: {
    color: '#E5E7EB',
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#020617',
  },
  chipActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  chipText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  chipTextActive: {
    color: '#022C22',
    fontWeight: '600',
  },
  primaryButton: {
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default NearMissScreen;
