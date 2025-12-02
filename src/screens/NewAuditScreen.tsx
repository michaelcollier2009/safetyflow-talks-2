import React, { useMemo, useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Modal,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
  updateDoc,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';

type RouteParams = {
  unitId?: string;
  unitName?: string;
  unitType?: string;
  jobNumber?: string;
  jobAddress?: string;
  jobContactName?: string;
  jobContactPhone?: string;

  // if present -> edit existing audit instead of creating new one
  auditId?: string;
};

type AuditStatus = 'pass' | 'needs_fix' | 'na';

type CategoryKey =
  | 'housekeeping'
  | 'fallProtection'
  | 'laddersScaffolds'
  | 'equipmentTraffic'
  | 'excavations'
  | 'chemicals'
  | 'electrical'
  | 'ppe'
  | 'docsSignage';

interface CategoryState {
  status: AuditStatus;
  notes: string;
}

interface AuditCategoriesState {
  [key: string]: CategoryState;
}

const STRINGS = {
  en: {
    backToProject: 'Back to project',
    screenTitle: 'Weekly Safety Audit',
    headingPrefix: 'Weekly safety audit – ',
    inspectorLabel: 'Auditor / safety lead',
    weekOfLabel: 'Week of',
    projectOverviewTitle: 'Project / department',
    overallNotesLabel: 'Overall notes / critical items',
    saveButton: 'Save weekly safety audit',
    saving: 'Saving…',
    exportButton: 'Export / Print PDF',
    statusPass: 'OK',
    statusNeedsFix: 'Needs fix',
    statusNA: 'N/A',
    modalTitle: 'Weekly safety audit saved.',
    modalUpdatedTitle: 'Weekly safety audit updated.',
    modalBody:
      'This audit is saved to SafetyFlow. You can export / print a PDF now or close and return to the project.',
    modalClose: 'Close',
    modalExport: 'Export / Print this audit',
    exportUnsupported:
      'Audit export / PDF is available from the web dashboard. Use a browser to print to PDF.',
  },
  es: {
    backToProject: 'Volver al proyecto',
    screenTitle: 'Auditoría semanal de seguridad',
    headingPrefix: 'Auditoría semanal de seguridad – ',
    inspectorLabel: 'Auditor / responsable de seguridad',
    weekOfLabel: 'Semana de',
    projectOverviewTitle: 'Proyecto / departamento',
    overallNotesLabel: 'Notas generales / puntos críticos',
    saveButton: 'Guardar auditoría semanal',
    saving: 'Guardando…',
    exportButton: 'Exportar / Imprimir PDF',
    statusPass: 'Correcto',
    statusNeedsFix: 'Corregir',
    statusNA: 'N/A',
    modalTitle: 'Auditoría semanal guardada.',
    modalUpdatedTitle: 'Auditoría semanal actualizada.',
    modalBody:
      'Esta auditoría se guardó en SafetyFlow. Puedes exportar / imprimir un PDF ahora o cerrar y volver al proyecto.',
    modalClose: 'Cerrar',
    modalExport: 'Exportar / Imprimir esta auditoría',
    exportUnsupported:
      'La exportación / PDF está disponible en el panel web. Usa un navegador para imprimir a PDF.',
  },
} as const;

const formatIsoDate = (d: Date): string => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (d: Date): string => {
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

const buildInitialCategories = (): AuditCategoriesState => ({
  housekeeping: { status: 'pass', notes: '' },
  fallProtection: { status: 'pass', notes: '' },
  laddersScaffolds: { status: 'pass', notes: '' },
  equipmentTraffic: { status: 'pass', notes: '' },
  excavations: { status: 'pass', notes: '' },
  chemicals: { status: 'pass', notes: '' },
  electrical: { status: 'pass', notes: '' },
  ppe: { status: 'pass', notes: '' },
  docsSignage: { status: 'pass', notes: '' },
});

const WeeklySafetyAuditScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { language } = useAppPreferences() as { language: 'en' | 'es' };
  const t = STRINGS[language];

  const params = route.params as RouteParams | undefined;
  const unitId = params?.unitId;
  const unitName = params?.unitName;
  const unitType = params?.unitType;
  const jobNumber = params?.jobNumber;
  const jobAddress = params?.jobAddress;
  const jobContactName = params?.jobContactName;
  const jobContactPhone = params?.jobContactPhone;
  const auditId = params?.auditId;
  const isEdit = !!auditId;

  const today = useMemo(() => new Date(), []);
  const [weekOf, setWeekOf] = useState<string>(formatIsoDate(today));
  const [weekDisplay, setWeekDisplay] = useState<string>(
    formatDisplayDate(today),
  );
  const [inspectorName, setInspectorName] = useState('');
  const [overallNotes, setOverallNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [loadingExisting, setLoadingExisting] = useState(false);

  const [categories, setCategories] =
    useState<AuditCategoriesState>(buildInitialCategories);

  // If opened in "edit" mode, load existing audit from Firestore
  useEffect(() => {
    if (!auditId) return;

    const load = async () => {
      try {
        setLoadingExisting(true);
        const ref = doc(db, 'weeklySafetyAudits', auditId);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data: any = snap.data();

          setInspectorName(data.inspectorName || '');
          if (data.weekOf) setWeekOf(String(data.weekOf));
          if (data.weekDisplay) {
            setWeekDisplay(String(data.weekDisplay));
          }

          if (data.categories) {
            setCategories((prev) => ({
              ...prev,
              ...data.categories,
            }));
          }
          if (data.overallNotes) {
            setOverallNotes(String(data.overallNotes));
          }
        }
      } catch (err) {
        console.error('Error loading existing audit', err);
      } finally {
        setLoadingExisting(false);
      }
    };

    load();
  }, [auditId]);

  const setCategoryStatus = (key: CategoryKey, status: AuditStatus) => {
    setCategories((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        status,
      },
    }));
  };

  const setCategoryNotes = (key: CategoryKey, notes: string) => {
    setCategories((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        notes,
      },
    }));
  };

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const handleSave = async () => {
    if (!unitId || !inspectorName.trim()) {
      if (Platform.OS === 'web') {
        window.alert('Add project and auditor name before saving.');
      } else {
        // basic native alert for validation only
        // eslint-disable-next-line no-alert
        alert('Add project and auditor name before saving.');
      }
      return;
    }

    setSaving(true);
    try {
      if (auditId) {
        // Update existing audit
        const ref = doc(db, 'weeklySafetyAudits', auditId);
        await updateDoc(ref, {
          unitId,
          unitName: unitName ?? '',
          unitType: unitType ?? '',
          jobNumber: jobNumber ?? null,
          jobAddress: jobAddress ?? null,
          jobContactName: jobContactName ?? null,
          jobContactPhone: jobContactPhone ?? null,
          inspectorName: inspectorName.trim(),
          weekOf,
          weekDisplay,
          categories,
          overallNotes: overallNotes.trim() || null,
          updatedAt: serverTimestamp(),
        });
      } else {
        // Create new audit
        const auditsRef = collection(db, 'weeklySafetyAudits');
        await addDoc(auditsRef, {
          unitId,
          unitName: unitName ?? '',
          unitType: unitType ?? '',
          jobNumber: jobNumber ?? null,
          jobAddress: jobAddress ?? null,
          jobContactName: jobContactName ?? null,
          jobContactPhone: jobContactPhone ?? null,
          inspectorName: inspectorName.trim(),
          weekOf,
          weekDisplay,
          categories,
          overallNotes: overallNotes.trim() || null,
          createdAt: serverTimestamp(),
        });
      }

      setShowSavedModal(true);
    } catch (err) {
      console.error('Error saving safety audit', err);
      if (Platform.OS === 'web') {
        window.alert('There was a problem saving this audit. Try again.');
      } else {
        // eslint-disable-next-line no-alert
        alert('There was a problem saving this audit. Try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  const buildAuditHtml = (): string => {
    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const statusLabel = (s: AuditStatus) => {
      switch (s) {
        case 'pass':
          return t.statusPass;
        case 'needs_fix':
          return t.statusNeedsFix;
        case 'na':
        default:
          return t.statusNA;
      }
    };

    const sectionRows: string[] = [];

    const pushCategory = (label: string, key: CategoryKey) => {
      const cat = categories[key];
      sectionRows.push(`
        <tr>
          <td>${escape(label)}</td>
          <td>${escape(statusLabel(cat.status))}</td>
          <td>${escape(cat.notes || '')}</td>
        </tr>
      `);
    };

    pushCategory('Housekeeping & access', 'housekeeping');
    pushCategory('Fall protection & edges', 'fallProtection');
    pushCategory('Ladders & scaffolds', 'laddersScaffolds');
    pushCategory(
      'Equipment, vehicles & traffic control',
      'equipmentTraffic',
    );
    pushCategory('Excavations & trenches', 'excavations');
    pushCategory(
      'Chemicals, SDS & spill controls',
      'chemicals',
    );
    pushCategory('Electrical & cords', 'electrical');
    pushCategory('PPE & visibility', 'ppe');
    pushCategory(
      'Signage, permits & documentation',
      'docsSignage',
    );

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Weekly Safety Audit – ${escape(unitName || '')}</title>
  <style>
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 24px;
      color: #111827;
    }
    h1 {
      font-size: 22px;
      margin-bottom: 4px;
    }
    h2 {
      font-size: 16px;
      margin-top: 18px;
      margin-bottom: 6px;
    }
    p {
      font-size: 13px;
      line-height: 1.5;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin-top: 8px;
      font-size: 13px;
    }
    th, td {
      border: 1px solid #d1d5db;
      padding: 6px 8px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background-color: #f3f4f6;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <h1>Weekly Safety Audit – ${escape(unitName || '')}</h1>
  <p><strong>Week of:</strong> ${escape(weekDisplay)}</p>
  <p><strong>Project type:</strong> ${escape(unitType || '')}</p>
  ${jobNumber ? `<p><strong>Job #:</strong> ${escape(jobNumber)}</p>` : ''}
  ${jobAddress ? `<p><strong>Address:</strong> ${escape(jobAddress)}</p>` : ''}
  ${
    jobContactName
      ? `<p><strong>Primary contact:</strong> ${escape(jobContactName)}</p>`
      : ''
  }
  ${
    jobContactPhone
      ? `<p><strong>Phone:</strong> ${escape(jobContactPhone)}</p>`
      : ''
  }
  <p><strong>Auditor:</strong> ${escape(inspectorName || '')}</p>

  <h2>Checklist summary</h2>
  <table>
    <thead>
      <tr>
        <th>Category</th>
        <th>Status</th>
        <th>Field notes / items</th>
      </tr>
    </thead>
    <tbody>
      ${sectionRows.join('')}
    </tbody>
  </table>

  <h2>Overall notes / critical items</h2>
  <p>${escape(overallNotes || '')}</p>
</body>
</html>
    `.trim();

    return html;
  };

  const handleExport = () => {
    if (Platform.OS === 'web') {
      try {
        const html = buildAuditHtml();
        const win = window.open('', '_blank');
        if (!win) return;
        win.document.open();
        win.document.write(html);
        win.document.close();
        win.focus();
        win.print();
      } catch (err) {
        console.error('Error exporting audit', err);
        window.alert('There was a problem exporting this audit.');
      }
    } else {
      // For now, message mobile users that PDF export is web-only
      // until expo-print / share is wired.
      // eslint-disable-next-line no-alert
      alert(t.exportUnsupported);
    }
  };

  const renderCategory = (
    key: CategoryKey,
    label: string,
    description: string,
  ) => {
    const cat = categories[key];

    return (
      <View style={styles.categoryCard} key={key}>
        <Text style={styles.categoryTitle}>{label}</Text>
        <Text style={styles.categoryDescription}>{description}</Text>

        <View style={styles.statusRow}>
          <StatusChip
            label={t.statusPass}
            active={cat.status === 'pass'}
            onPress={() => setCategoryStatus(key, 'pass')}
            tone="good"
          />
          <StatusChip
            label={t.statusNeedsFix}
            active={cat.status === 'needs_fix'}
            onPress={() => setCategoryStatus(key, 'needs_fix')}
            tone="warn"
          />
          <StatusChip
            label={t.statusNA}
            active={cat.status === 'na'}
            onPress={() => setCategoryStatus(key, 'na')}
            tone="muted"
          />
        </View>

        <TextInput
          style={styles.notesInput}
          value={cat.notes}
          onChangeText={(text) => setCategoryNotes(key, text)}
          placeholder="Notes, locations, or corrective actions"
          placeholderTextColor="#6B7280"
          multiline
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top bar */}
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

          <Text style={styles.screenTitle}>
            {isEdit ? 'Edit Weekly Safety Audit' : t.screenTitle}
          </Text>
          <View style={{ width: 80 }} />
        </View>

        {loadingExisting && (
          <View style={styles.loadingBar}>
            <ActivityIndicator size="small" color="#A7F3D0" />
            <Text style={styles.loadingText}>Loading audit…</Text>
          </View>
        )}

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 32 }}
        >
          {/* Heading */}
          <View style={styles.headingCard}>
            <Text style={styles.headingLabel}>{t.headingPrefix}</Text>
            <Text style={styles.headingDate}>{weekDisplay}</Text>
          </View>

          {/* Project overview */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t.projectOverviewTitle}</Text>
            <View style={{ height: 6 }} />
            {unitName ? (
              <Text style={styles.projectName}>{unitName}</Text>
            ) : (
              <Text style={styles.projectName}>Project not specified</Text>
            )}
            {unitType ? (
              <Text style={styles.projectMeta}>{unitType}</Text>
            ) : null}
            {jobNumber ? (
              <Text style={styles.projectMeta}>Job number: {jobNumber}</Text>
            ) : null}
            {jobAddress ? (
              <Text style={styles.projectMeta}>Address: {jobAddress}</Text>
            ) : null}
            {jobContactName ? (
              <Text style={styles.projectMeta}>
                Primary contact: {jobContactName}
              </Text>
            ) : null}
            {jobContactPhone ? (
              <Text style={styles.projectMeta}>
                Phone: {jobContactPhone}
              </Text>
            ) : null}
          </View>

          {/* Inspector / week-of */}
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>{t.inspectorLabel}</Text>
            <TextInput
              style={styles.input}
              value={inspectorName}
              onChangeText={setInspectorName}
              placeholder="Name / title"
              placeholderTextColor="#4B5563"
            />
            <View style={{ height: 10 }} />
            <Text style={styles.fieldLabel}>{t.weekOfLabel}</Text>
            <TextInput
              style={styles.input}
              value={weekDisplay}
              editable={false}
              placeholderTextColor="#4B5563"
            />
          </View>

          {/* Elite checklist sections */}
          {renderCategory(
            'housekeeping',
            'Housekeeping & access',
            'Debris, walking/working surfaces, access ways, stairs, and housekeeping in laydown areas.',
          )}
          {renderCategory(
            'fallProtection',
            'Fall protection & edges',
            'Guardrails, leading edges, openings, harnesses, lanyards, anchor points, and tie-off practices.',
          )}
          {renderCategory(
            'laddersScaffolds',
            'Ladders & scaffolds',
            'Condition, setup, access, tags, inspections, and use of ladders, scaffolds, and mobile platforms.',
          )}
          {renderCategory(
            'equipmentTraffic',
            'Equipment, vehicles & traffic control',
            'Spotters, backing, travel paths, barricades, signage, flagging, and separation from pedestrians.',
          )}
          {renderCategory(
            'excavations',
            'Excavations & trenches',
            'Sloping, shoring, shielding, access/egress, spoil placement, utilities, and soil conditions.',
          )}
          {renderCategory(
            'chemicals',
            'Chemicals, SDS & spill controls',
            'Labeling, storage, SDS access, spill controls, and correct PPE for chemicals.',
          )}
          {renderCategory(
            'electrical',
            'Electrical & cords',
            'Temporary power, GFCI, cord condition, panels, lockout/tagout, and overhead/underground lines.',
          )}
          {renderCategory(
            'ppe',
            'PPE & visibility',
            'Hard hats, eye/face protection, gloves, footwear, high-visibility gear, and hearing protection.',
          )}
          {renderCategory(
            'docsSignage',
            'Signage, permits & documentation',
            'Hot work, confined space, excavation permits, daily JSAs, postings, and emergency info.',
          )}

          {/* Overall notes */}
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>{t.overallNotesLabel}</Text>
            <TextInput
              style={[styles.input, { minHeight: 80 }]}
              value={overallNotes}
              onChangeText={setOverallNotes}
              multiline
              placeholder="Summarize major findings, critical items, and follow-up actions."
              placeholderTextColor="#4B5563"
            />
          </View>

          {/* Actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.exportButton}
              onPress={handleExport}
            >
              <Ionicons
                name="print-outline"
                size={16}
                color="#E5E7EB"
                style={{ marginRight: 4 }}
              />
              <Text style={styles.exportButtonText}>{t.exportButton}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.saveButton, saving && { opacity: 0.8 }]}
              onPress={handleSave}
              disabled={saving}
            >
              {saving && (
                <ActivityIndicator
                  size="small"
                  color="#022C22"
                  style={{ marginRight: 6 }}
                />
              )}
              <Text style={styles.saveButtonText}>
                {saving ? t.saving : t.saveButton}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Saved modal */}
        <Modal
          visible={showSavedModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSavedModal(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>
                {isEdit ? t.modalUpdatedTitle : t.modalTitle}
              </Text>
              <Text style={styles.modalBody}>{t.modalBody}</Text>

              <View style={styles.modalActionsRow}>
                <TouchableOpacity
                  style={styles.modalSecondaryButton}
                  onPress={() => {
                    setShowSavedModal(false);
                    handleExport();
                  }}
                >
                  <Text style={styles.modalSecondaryText}>
                    {t.modalExport}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalPrimaryButton}
                  onPress={() => {
                    setShowSavedModal(false);
                    navigation.goBack();
                  }}
                >
                  <Text style={styles.modalPrimaryText}>
                    {t.modalClose}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

type StatusChipProps = {
  label: string;
  active: boolean;
  onPress: () => void;
  tone: 'good' | 'warn' | 'muted';
};

const StatusChip: React.FC<StatusChipProps> = ({
  label,
  active,
  onPress,
  tone,
}) => {
  const baseBorder =
    tone === 'good'
      ? '#16A34A'
      : tone === 'warn'
      ? '#F97316'
      : '#4B5563';
  const baseBg =
    tone === 'good'
      ? '#022C22'
      : tone === 'warn'
      ? '#451A03'
      : '#020617';

  return (
    <TouchableOpacity
      style={[
        styles.statusChip,
        {
          borderColor: active ? baseBorder : '#4B5563',
          backgroundColor: active ? baseBg : '#020617',
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.statusChipText,
          { color: active ? '#F9FAFB' : '#E5E7EB' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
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
  headingCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  headingLabel: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  headingDate: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
    marginTop: 2,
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
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  projectName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  projectMeta: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: '#F9FAFB',
  },
  categoryCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  categoryDescription: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  notesInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: '#F9FAFB',
    marginTop: 10,
    minHeight: 60,
  },
  loadingBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    marginBottom: 8,
    marginHorizontal: 4,
  },
  loadingText: {
    fontSize: 11,
    color: '#E5E7EB',
    marginLeft: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 4,
    marginBottom: 12,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  exportButtonText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  saveButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.85)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  modalBody: {
    fontSize: 12,
    color: '#D1D5DB',
    marginTop: 6,
  },
  modalActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 16,
  },
  modalSecondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  modalSecondaryText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  modalPrimaryButton: {
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  modalPrimaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default WeeklySafetyAuditScreen;
