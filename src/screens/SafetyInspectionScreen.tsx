import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Linking } from 'react-native';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';
interface OpenInspection {
  id: string;
  unitId: string;
  unitName?: string | null;
  status: 'Open' | 'Closed';
  createdAtText: string;
  findings?: string | null;
}

const STRINGS = {
  en: {
    backToProject: 'Back to project',
    title: 'Safety inspection walkthrough',
    projectNotSpecified: 'Project not specified',
    sections: {
      housekeeping: 'General housekeeping',
      fallProtection: 'Fall protection',
      access: 'Access, ladders, and scaffolds',
      equipment: 'Equipment and vehicles',
      electrical: 'Electrical and cords',
      ppe: 'PPE and safety documents',
    },
    checkLabels: {
      housekeeping_debris:
        'Walkways, stairs, and access ways free of debris and trip hazards',
      housekeeping_materials:
        'Materials stored neatly; no protruding nails, banding, or sharp edges',
      housekeeping_spills:
        'Spills, mud, and slick areas controlled or flagged',
      fall_edges:
        'Leading edges, open sides, and floor openings protected with rails or covers',
      fall_holes:
        'Holes covered, labeled, and secured against displacement',
      fall_walkers:
        'Work at height uses proper platforms, scaffolds, or lifts (no ladder abuse)',
      access_ladders:
        'Ladders in good condition, set up correctly, tied off when required',
      access_scaffolds:
        'Scaffold tags current; platforms fully decked with safe access',
      access_stairs: 'Temporary stairs and handrails installed where required',
      equipment_spotters:
        'Spotters used where required; no workers inside equipment swing radius',
      equipment_traffic:
        'Traffic control, barricades, and signage in place for deliveries and lifts',
      equipment_parking:
        'Equipment parked in a safe position with implements lowered',
      electrical_gfci:
        'All temporary power protected by GFCI; no missing covers or open boxes',
      electrical_cords:
        'Cords and cables routed to minimize trip / damage, protected from pinch points',
      electrical_lockout:
        'Lockout/tagout used for energized work where required',
      ppe_hardhats:
        'Hard hats, eyewear, and basic PPE being worn in required areas',
      ppe_highviz:
        'High-visibility garments used around traffic and equipment',
      ppe_docs:
        'SDS, JSAs, and permits available and match work being performed',
    },
    projectMeta: {
      unitType: 'Type',
      jobNumber: 'Job number',
      address: 'Address',
      contact: 'Primary contact',
      phone: 'Phone',
    },
    photoButton: 'Add photo',
    takingPhoto: 'Opening camera…',
    findingsLabel: 'Notes / findings',
    findingsPlaceholder:
      'List hazards, locations, and corrective actions needed.',
    saveButton: 'Save inspection',
    saving: 'Saving…',
    emailButton: 'Email results',
    emailSubject: 'Safety inspection findings',
    emailBodyIntro:
      'Attached/linked are the latest SafetyFlow inspection notes.\n\nProject:',
    openIssuesTitle: 'Open inspections',
    markCorrected: 'Mark as corrected',
    noOpenInspections: 'No open inspections for this project.',
  },
  es: {
    backToProject: 'Volver al proyecto',
    title: 'Recorrido de inspección de seguridad',
    projectNotSpecified: 'Proyecto no especificado',
    sections: {
      housekeeping: 'Orden y limpieza general',
      fallProtection: 'Protección contra caídas',
      access: 'Accesos, escaleras y andamios',
      equipment: 'Equipos y vehículos',
      electrical: 'Eléctrico y extensiones',
      ppe: 'EPP y documentos de seguridad',
    },
    checkLabels: {
      housekeeping_debris:
        'Pasillos, escaleras y accesos libres de basura y peligros de tropiezo',
      housekeeping_materials:
        'Materiales almacenados ordenadamente; sin clavos o bordes expuestos',
      housekeeping_spills:
        'Derrames, lodo y zonas resbalosas controladas o señalizadas',
      fall_edges:
        'Bordes expuestos y vanos protegidos con barandas o cubiertas',
      fall_holes:
        'Aberturas cubiertas, rotuladas y aseguradas contra desplazamiento',
      fall_walkers:
        'Trabajo en altura con plataformas, andamios o alza-hombres adecuados',
      access_ladders:
        'Escaleras en buen estado, instaladas correctamente y fijadas cuando se requiere',
      access_scaffolds:
        'Andamios con tarjetas vigentes; plataformas completas y con acceso seguro',
      access_stairs:
        'Escaleras temporales y pasamanos instalados donde se requiere',
      equipment_spotters:
        'Se usan señalistas donde se requiere; nadie dentro del radio de giro',
      equipment_traffic:
        'Control de tráfico, barreras y señalización para entregas y maniobras',
      equipment_parking:
        'Equipos estacionados en posición segura con implementos abajo',
      electrical_gfci:
        'Toda energía temporal protegida con GFCI; sin cajas abiertas',
      electrical_cords:
        'Cables y extensiones enrutados para evitar daño y tropiezos',
      electrical_lockout:
        'Bloqueo/etiquetado usado para trabajos energizados cuando se requiere',
      ppe_hardhats:
        'Cascos, lentes y EPP básico usado en las áreas requeridas',
      ppe_highviz:
        'Ropa de alta visibilidad usada cerca de tráfico y equipos',
      ppe_docs:
        'HDS, ATS y permisos disponibles y acordes al trabajo actual',
    },
    projectMeta: {
      unitType: 'Tipo',
      jobNumber: 'N.º de obra',
      address: 'Dirección',
      contact: 'Contacto principal',
      phone: 'Teléfono',
    },
    photoButton: 'Agregar foto',
    takingPhoto: 'Abriendo cámara…',
    findingsLabel: 'Notas / hallazgos',
    findingsPlaceholder:
      'Enumera peligros, ubicaciones y acciones correctivas necesarias.',
    saveButton: 'Guardar inspección',
    saving: 'Guardando…',
    emailButton: 'Enviar resultados por correo',
    emailSubject: 'Hallazgos de inspección de seguridad',
    emailBodyIntro:
      'Adjunto/enlace encontrarás las notas de la última inspección SafetyFlow.\n\nProyecto:',
    openIssuesTitle: 'Inspecciones abiertas',
    markCorrected: 'Marcar como corregida',
    noOpenInspections: 'No hay inspecciones abiertas para este proyecto.',
  },
} as const;

const SECTION_GROUPS = [
  {
    id: 'housekeeping',
    sectionKey: 'housekeeping',
    itemKeys: [
      'housekeeping_debris',
      'housekeeping_materials',
      'housekeeping_spills',
    ],
  },
  {
    id: 'fallProtection',
    sectionKey: 'fallProtection',
    itemKeys: ['fall_edges', 'fall_holes', 'fall_walkers'],
  },
  {
    id: 'access',
    sectionKey: 'access',
    itemKeys: ['access_ladders', 'access_scaffolds', 'access_stairs'],
  },
  {
    id: 'equipment',
    sectionKey: 'equipment',
    itemKeys: [
      'equipment_spotters',
      'equipment_traffic',
      'equipment_parking',
    ],
  },
  {
    id: 'electrical',
    sectionKey: 'electrical',
    itemKeys: [
      'electrical_gfci',
      'electrical_cords',
      'electrical_lockout',
    ],
  },
  {
    id: 'ppe',
    sectionKey: 'ppe',
    itemKeys: ['ppe_hardhats', 'ppe_highviz', 'ppe_docs'],
  },
];

const SafetyInspectionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { language } = useAppPreferences() as { language: 'en' | 'es' };
  const t = (STRINGS as any)[language];

  const params = (route.params as {
    unitId?: string;
    unitName?: string;
    unitType?: string;
    jobNumber?: string;
    jobAddress?: string;
    jobContactName?: string;
    jobContactPhone?: string;
  }) ?? {};

  const {
    unitId,
    unitName,
    unitType,
    jobNumber,
    jobAddress,
    jobContactName,
    jobContactPhone,
  } = params;

  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [findings, setFindings] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [openInspections, setOpenInspections] = useState<OpenInspection[]>(
    [],
  );
  const [loadingOpen, setLoadingOpen] = useState(true);

  useEffect(() => {
    if (!unitId) {
      setOpenInspections([]);
      setLoadingOpen(false);
      return;
    }

    const qRef = query(
      collection(db, 'safetyInspections'),
      where('unitId', '==', unitId),
      where('status', '==', 'Open'),
    );

    const unsub = onSnapshot(
      qRef,
      (snap) => {
        const list: OpenInspection[] = snap.docs.map((d) => {
          const data: any = d.data();
          let createdAtText = '';
          if (data.createdAt && typeof data.createdAt.toDate === 'function') {
            createdAtText = data.createdAt
              .toDate()
              .toLocaleString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });
          }
          return {
            id: d.id,
            unitId: data.unitId,
            unitName: data.unitName ?? null,
            status: data.status === 'Closed' ? 'Closed' : 'Open',
            createdAtText,
            findings: data.findings ?? null,
          };
        });
        setOpenInspections(list);
        setLoadingOpen(false);
      },
      (err) => {
        console.error('Error loading open inspections', err);
        setOpenInspections([]);
        setLoadingOpen(false);
      },
    );

    return () => unsub();
  }, [unitId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const toggleCheck = (key: string) => {
    setChecks((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleAddPhoto = async () => {
    try {
      setUploading(true);

      const { status } =
        await ImagePicker.requestCameraPermissionsAsync();

      if (status !== 'granted') {
        if (Platform.OS === 'web') {
          window.alert('Camera permission is required to add photos.');
        } else {
          Alert.alert(
            'SafetyFlow',
            'Camera permission is required to add photos.',
          );
        }
        setUploading(false);
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.7,
      });

      if (result.canceled) {
        setUploading(false);
        return;
      }

      const asset = result.assets && result.assets[0];
      if (!asset || !asset.uri) {
        setUploading(false);
        return;
      }

      setPhotos((prev) => [...prev, asset.uri]);
    } catch (err) {
      console.error('Add photo error', err);
      if (Platform.OS === 'web') {
        window.alert('Could not open camera. Try again.');
      } else {
        Alert.alert('SafetyFlow', 'Could not open camera. Try again.');
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!unitId) {
      if (Platform.OS === 'web') {
        window.alert('Missing project ID for this inspection.');
      } else {
        Alert.alert(
          'SafetyFlow',
          'Missing project ID for this inspection.',
        );
      }
      return;
    }

    try {
      setSaving(true);
      const inspectionsRef = collection(db, 'safetyInspections');

      await addDoc(inspectionsRef, {
        unitId,
        unitName: unitName ?? null,
        unitType: unitType ?? null,
        jobNumber: jobNumber ?? null,
        jobAddress: jobAddress ?? null,
        jobContactName: jobContactName ?? null,
        jobContactPhone: jobContactPhone ?? null,
        checks,
        findings: findings.trim() || null,
        photoUris: photos,
        status: 'Open',
        createdAt: serverTimestamp(),
      });

      setFindings('');
      setChecks({});
      setPhotos([]);
    } catch (err) {
      console.error('Error saving inspection', err);
      if (Platform.OS === 'web') {
        window.alert('There was a problem saving this inspection.');
      } else {
        Alert.alert(
          'SafetyFlow',
          'There was a problem saving this inspection.',
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEmail = () => {
    const projectLine = unitName || t.projectNotSpecified;
    const checkedKeys = Object.keys(checks).filter((k) => checks[k]);
    const lines: string[] = [];

    lines.push(`${t.emailBodyIntro} ${projectLine}`);
    lines.push('');
    lines.push('Checklist items marked as OK / complete:');
    if (checkedKeys.length === 0) {
      lines.push('- (none marked)');
    } else {
      checkedKeys.forEach((key) => {
        const label =
          t.checkLabels[key] || key.replace(/_/g, ' ');
        lines.push(`- ${label}`);
      });
    }
    lines.push('');
    lines.push('Notes / findings:');
    lines.push(findings.trim() || '(none entered)');

    const bodyEncoded = encodeURIComponent(lines.join('\n'));
    const subjectEncoded = encodeURIComponent(t.emailSubject);
    const mailto = `mailto:?subject=${subjectEncoded}&body=${bodyEncoded}`;

    Linking.openURL(mailto).catch((err) =>
      console.error('Email open error', err),
    );
  };

  const handleMarkCorrected = async (id: string) => {
    try {
      const ref = doc(db, 'safetyInspections', id);
      await updateDoc(ref, {
        status: 'Closed',
        closedAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('Mark corrected error', err);
      if (Platform.OS === 'web') {
        window.alert('Could not mark this inspection as corrected.');
      } else {
        Alert.alert(
          'SafetyFlow',
          'Could not mark this inspection as corrected.',
        );
      }
    }
  };

  const projectTitle =
    unitName || t.projectNotSpecified;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top bar – ONLY back button, no big title */}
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
            <Text style={styles.backText}>{t.backToProject}</Text>
          </TouchableOpacity>
          <View style={{ width: 80 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Project info – project name as title */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{projectTitle}</Text>

            {unitType ? (
              <Text style={styles.projectMeta}>
                {t.projectMeta.unitType}: {unitType}
              </Text>
            ) : null}

            {jobNumber ? (
              <Text style={styles.projectMeta}>
                {t.projectMeta.jobNumber}: {jobNumber}
              </Text>
            ) : null}

            {jobAddress ? (
              <Text style={styles.projectMeta}>
                {t.projectMeta.address}: {jobAddress}
              </Text>
            ) : null}

            {jobContactName ? (
              <Text style={styles.projectMeta}>
                {t.projectMeta.contact}: {jobContactName}
              </Text>
            ) : null}

            {jobContactPhone ? (
              <Text style={styles.projectMeta}>
                {t.projectMeta.phone}: {jobContactPhone}
              </Text>
            ) : null}
          </View>

          {/* Checklist */}
          <View style={styles.card}>
            {SECTION_GROUPS.map((section) => (
              <View key={section.id} style={{ marginBottom: 12 }}>
                <Text style={styles.sectionHeading}>
                  {t.sections[section.sectionKey]}
                </Text>
                {section.itemKeys.map((itemKey) => {
                  const checked = !!checks[itemKey];
                  const label =
                    t.checkLabels[itemKey] ||
                    itemKey.replace(/_/g, ' ');
                  return (
                    <TouchableOpacity
                      key={itemKey}
                      style={styles.checkRow}
                      onPress={() => toggleCheck(itemKey)}
                    >
                      <Ionicons
                        name={
                          checked
                            ? 'checkbox-outline'
                            : 'square-outline'
                        }
                        size={18}
                        color={checked ? '#22C55E' : '#9CA3AF'}
                        style={{ marginRight: 8 }}
                      />
                      <Text style={styles.checkText}>{label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}

            {/* Photos */}
            <View style={{ marginTop: 4 }}>
              <TouchableOpacity
                style={[
                  styles.photoButton,
                  uploading && { opacity: 0.7 },
                ]}
                onPress={handleAddPhoto}
                disabled={uploading}
              >
                {uploading ? (
                  <ActivityIndicator
                    size="small"
                    color="#022C22"
                    style={{ marginRight: 6 }}
                  />
                ) : (
                  <Ionicons
                    name="camera-outline"
                    size={16}
                    color="#022C22"
                    style={{ marginRight: 6 }}
                  />
                )}
                <Text style={styles.photoButtonText}>
                  {uploading ? t.takingPhoto : t.photoButton}
                </Text>
              </TouchableOpacity>

              {photos.length > 0 && (
                <Text style={styles.photoMeta}>
                  {photos.length} photo
                  {photos.length === 1 ? '' : 's'} attached
                </Text>
              )}
            </View>
          </View>

          {/* Findings / notes */}
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>{t.findingsLabel}</Text>
            <TextInput
              style={[styles.input, { minHeight: 80 }]}
              value={findings}
              onChangeText={setFindings}
              multiline
              placeholder={t.findingsPlaceholder}
              placeholderTextColor="#4B5563"
            />
          </View>

          {/* Open inspections */}
          <View style={styles.card}>
            <View style={styles.openHeaderRow}>
              <Text style={styles.cardTitle}>
                {t.openIssuesTitle}
              </Text>
              {loadingOpen && (
                <ActivityIndicator
                  size="small"
                  color="#E5E7EB"
                />
              )}
            </View>

            {openInspections.length === 0 && !loadingOpen ? (
              <Text style={styles.emptyText}>
                {t.noOpenInspections}
              </Text>
            ) : (
              openInspections.map((insp) => (
                <View
                  key={insp.id}
                  style={styles.openInspectionCard}
                >
                  <Text style={styles.openInspectionTitle}>
                    {insp.unitName || projectTitle}
                  </Text>
                  {insp.createdAtText ? (
                    <Text style={styles.openInspectionMeta}>
                      {insp.createdAtText}
                    </Text>
                  ) : null}
                  {insp.findings ? (
                    <Text style={styles.openInspectionNotes}>
                      {insp.findings}
                    </Text>
                  ) : null}
                  <View style={styles.openInspectionActions}>
                    <TouchableOpacity
                      style={styles.markCorrectedButton}
                      onPress={() =>
                        handleMarkCorrected(insp.id)
                      }
                    >
                      <Text
                        style={styles.markCorrectedButtonText}
                      >
                        {t.markCorrected}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>

          {/* Actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.emailButton}
              onPress={handleEmail}
              disabled={saving}
            >
              <Text style={styles.emailButtonText}>
                {t.emailButton}
              </Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleBack}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>
                {t.backToProject}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.saveButton,
                saving && { opacity: 0.8 },
              ]}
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
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  projectMeta: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
    marginTop: 4,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  checkText: {
    flex: 1,
    fontSize: 11,
    color: '#D1D5DB',
  },
  photoButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  photoButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#022C22',
  },
  photoMeta: {
    marginTop: 4,
    fontSize: 10,
    color: '#9CA3AF',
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
  openHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  openInspectionCard: {
    marginTop: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  openInspectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  openInspectionMeta: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  openInspectionNotes: {
    fontSize: 11,
    color: '#CBD5F5',
    marginTop: 4,
  },
  openInspectionActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 6,
  },
  markCorrectedButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  markCorrectedButtonText: {
    fontSize: 11,
    color: '#A7F3D0',
  },
  emptyText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  emailButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#0EA5E9',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  emailButtonText: {
    fontSize: 12,
    color: '#7DD3FC',
  },
  cancelButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  cancelButtonText: {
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
});

export default SafetyInspectionScreen;
