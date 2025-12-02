import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  Modal,
  TextInput,
  Linking,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  collection,
  addDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { useAppPreferences } from '../context/AppPreferencesContext';
import type { AuditStatus } from '../data/audits';

type WeeklySafetyAuditRoute = RouteProp<
  RootStackParamList,
  'WeeklySafetyAudit'
>;

interface CategoryDef {
  id: string;
  title: string;
  description: string;
}

interface CategoryItemDef {
  id: string;
  label: string;
}

interface AuditCategoryState {
  id: string;
  title: string;
  description: string;
  status: AuditStatus | '';
  notes: string;
  initials: string;
  details: Record<string, AuditStatus | ''>;
}

const CATEGORY_DEFINITIONS: CategoryDef[] = [
  {
    id: 'housekeeping',
    title: 'General housekeeping & access',
    description:
      'Walkways, stairs, work areas, and material laydown kept clean, organized, and free of trip hazards.',
  },
  {
    id: 'fall_protection',
    title: 'Fall protection (Subpart M)',
    description:
      'Edges, openings, and elevated work protected per OSHA Subpart M.',
  },
  {
    id: 'access_ladders_scaffolds',
    title: 'Access, ladders, and scaffolds',
    description:
      'Safe access to all work locations; ladders and scaffolds inspected.',
  },
  {
    id: 'equipment_vehicles',
    title: 'Equipment, vehicles, and cranes',
    description:
      'Mobile equipment, cranes, and delivery vehicles operated and parked safely.',
  },
  {
    id: 'excavations_trenching',
    title: 'Excavations and trenching (Subpart P)',
    description:
      'Soil classification, protective systems, access/egress, and utility locates verified.',
  },
  {
    id: 'electrical_temp_power',
    title: 'Electrical and temporary power',
    description:
      'Temporary power, cords, and panels protected from damage and moisture.',
  },
  {
    id: 'fire_hot_work',
    title: 'Fire protection and hot work',
    description:
      'Fire extinguishers, hot work controls, welding screens, and housekeeping at ignition sources.',
  },
  {
    id: 'ppe',
    title: 'PPE enforcement in the field',
    description:
      'Required PPE worn, task-specific PPE in use, and specialty PPE available where needed.',
  },
  {
    id: 'safety_docs',
    title: 'Safety documents, JSAs, and records',
    description:
      'JSAs, permits, SDS, and training/orientation records available and aligned with work.',
  },
];

const CATEGORY_ITEMS: Record<string, CategoryItemDef[]> = {
  housekeeping: [
    {
      id: 'hk_walkways_clear',
      label: 'Walkways / stairs clear of debris, cords, and trip hazards',
    },
    {
      id: 'hk_materials_stacked',
      label:
        'Materials stacked stable; banding, nails, and strapping controlled',
    },
    {
      id: 'hk_spills_controlled',
      label: 'Mud, water, and slick areas controlled or flagged off',
    },
    {
      id: 'hk_exits_accessible',
      label: 'Exit routes and emergency access kept clear',
    },
    {
      id: 'hk_lighting',
      label: 'Adequate lighting in work and travel areas',
    },
    {
      id: 'hk_stair_rails',
      label: 'Stair rails, handrails, and treads in good condition',
    },
    {
      id: 'hk_laydown_zones',
      label: 'Material laydown zones defined and respected',
    },
    {
      id: 'hk_trash_management',
      label: 'Trash chutes / dumpsters used; no random debris piles',
    },
  ],
  fall_protection: [
    {
      id: 'fp_edges_protected',
      label:
        'Leading edges and open sides protected with guardrails or compliant systems',
    },
    {
      id: 'fp_openings_covered',
      label: 'Floor openings covered, labeled, and secured against movement',
    },
    {
      id: 'fp_pf_used',
      label: 'Harness, lanyard, and anchors used correctly where required',
    },
    {
      id: 'fp_ladders_three_points',
      label: 'Three points of contact maintained on ladders / access points',
    },
    {
      id: 'fp_rescue_plan',
      label: 'Rescue plan in place for workers using fall arrest systems',
    },
    {
      id: 'fp_edge_distance',
      label:
        'Leading edge distances respected (6 ft general rule, more where required)',
    },
    {
      id: 'fp_hole_marking',
      label: 'Floor holes marked “HOLE” or equivalent and clearly visible',
    },
    {
      id: 'fp_controlled_access',
      label:
        'Controlled access zones used only where allowed and supervised by competent person',
    },
  ],
  access_ladders_scaffolds: [
    {
      id: 'ac_ladders_condition',
      label: 'Ladders in good condition, set up correctly, and secured',
    },
    {
      id: 'ac_ladders_top_step',
      label: 'No standing on top step / top cap of stepladders',
    },
    {
      id: 'ac_scaffolds_tagged',
      label:
        'Scaffolds fully decked, guardrailed, and tag system (green/yellow/red) in use',
    },
    {
      id: 'ac_scaffold_inspections',
      label: 'Scaffold inspections documented as required',
    },
    {
      id: 'ac_access_provided',
      label: 'Safe access routes to all work faces and levels',
    },
    {
      id: 'ac_scaffold_ties',
      label:
        'Scaffolds tied / braced per design; no obvious sway or instability',
    },
    {
      id: 'ac_ladder_clearances',
      label:
        'Ladders have proper top and side clearances at access points',
    },
    {
      id: 'ac_no_homemade',
      label: 'No homemade ladders or makeshift climbing devices in use',
    },
  ],
  equipment_vehicles: [
    {
      id: 'eq_pretrip_inspections',
      label: 'Daily pre-trip inspections completed and documented',
    },
    {
      id: 'eq_spotters_used',
      label:
        'Spotters / signals used where required; no workers in equipment blind spots',
    },
    {
      id: 'eq_parking_safe',
      label:
        'Equipment parked safely with implements lowered and keys secured',
    },
    {
      id: 'cr_signal_person',
      label: 'Crane / rigging signal person trained and designated',
    },
    {
      id: 'cr_ground_conditions',
      label: 'Ground conditions for cranes and heavy equipment evaluated',
    },
    {
      id: 'cr_load_charts',
      label: 'Load charts, radius, and configuration verified',
    },
    {
      id: 'eq_backing_alarms',
      label: 'Backup alarms and horns functional for mobile equipment',
    },
    {
      id: 'eq_exclusion_zones',
      label: 'Exclusion zones around swings, picks, and swing radiuses enforced',
    },
  ],
  excavations_trenching: [
    {
      id: 'ex_soil_class',
      label:
        'Soil classified (Type A/B/C) to determine slope, benching, or box',
    },
    {
      id: 'ex_protection_method',
      label:
        'Protective system in place (slope/bench/shield) for depths requiring it',
    },
    {
      id: 'ex_utility_locates',
      label: 'All known utilities located / marked before digging',
    },
    {
      id: 'ex_atmosphere_test',
      label:
        'Atmosphere tested in deep/existing or potentially hazardous excavations',
    },
    {
      id: 'ex_egress',
      label: 'Ladders or egress within 25 ft of workers in trench',
    },
    {
      id: 'ex_spoil_placement',
      label:
        'Spoil piles, equipment, and materials kept back from the edge as required',
    },
    {
      id: 'ex_water_control',
      label: 'Water, seepage, and rain managed; no standing water at footing',
    },
    {
      id: 'ex_daily_competent',
      label:
        'Daily competent-person inspection documented or clearly performed',
    },
  ],
  electrical_temp_power: [
    {
      id: 'el_gfci_in_use',
      label: 'All temporary outlets and cords protected by GFCI',
    },
    {
      id: 'el_cords_routed',
      label: 'Cords routed to avoid trip, pinch, and vehicle damage',
    },
    {
      id: 'el_panels_closed',
      label: 'Panels and boxes closed; no open live conductors',
    },
    {
      id: 'el_temp_lighting',
      label:
        'Temporary lighting protected from breakage and weather as required',
    },
    {
      id: 'el_cords_condition',
      label: 'Extension cords in good condition; no tape repairs or exposed wires',
    },
    {
      id: 'el_lockout_in_use',
      label: 'Lockout/Tagout used where required for energized work',
    },
    {
      id: 'el_overhead_lines',
      label:
        'Overhead lines identified; clearance maintained for cranes/equipment',
    },
  ],
  fire_hot_work: [
    {
      id: 'fw_extinguishers',
      label:
        'Fire extinguishers present, accessible, and monthly inspections up to date',
    },
    {
      id: 'fw_hot_work_permit',
      label: 'Hot work permits in use where required',
    },
    {
      id: 'fw_welding_screens',
      label: 'Welding screens in place to protect others from arc and sparks',
    },
    {
      id: 'fw_fire_watch',
      label:
        'Fire watch assigned as needed during and after hot work operations',
    },
    {
      id: 'fw_housekeeping',
      label:
        'Combustible materials cleared from hot work area or properly shielded',
    },
    {
      id: 'fw_storage',
      label:
        'Flammable/combustible liquids stored in proper cabinets or containers',
    },
    {
      id: 'fw_spark_control',
      label: 'Spark paths controlled; no ignition sources at lower levels',
    },
  ],
  ppe: [
    {
      id: 'ppe_required_worn',
      label: 'Hard hats, eye protection, and hi-viz worn where required',
    },
    {
      id: 'ppe_task_specific',
      label: 'Task-specific PPE (hearing, gloves, face shields) in use',
    },
    {
      id: 'ppe_respiratory',
      label: 'Respirators used where required and fit-tested when applicable',
    },
    {
      id: 'ppe_condition',
      label: 'PPE in good condition; no damaged harnesses, lenses, or shells',
    },
    {
      id: 'ppe_signage',
      label: 'PPE-required areas clearly signed at entrances',
    },
  ],
  safety_docs: [
    {
      id: 'docs_sds_jsa',
      label: 'SDS / JSAs / permits available and match work being done',
    },
    {
      id: 'docs_training',
      label:
        'Jobsite training and orientation records available for workers present',
    },
    {
      id: 'docs_pre_task_plans',
      label:
        'Pre-task plans / JSAs completed, reviewed with crew, and signed when required',
    },
    {
      id: 'docs_permits_current',
      label:
        'Hot work, confined space, and other permits current and posted as needed',
    },
    {
      id: 'docs_incident_reporting',
      label:
        'Near-miss / incident reporting process posted and understood by crew',
    },
  ],
};

const OSHA_REF_BY_CATEGORY: Record<string, string> = {
  housekeeping:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  fall_protection:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  access_ladders_scaffolds:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  equipment_vehicles:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  excavations_trenching:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  electrical_temp_power:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  fire_hot_work:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  ppe:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
  safety_docs:
    'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
};

const STRINGS = {
  en: {
    backToProject: 'Back to project',
    title: 'Weekly safety audit',
    subtitle: '',
    supervisorLabel: 'Supervisor / manager',
    supervisorPlaceholder: 'Who is responsible for this project?',
    inspectorLabel: 'Inspector name',
    inspectorPlaceholder: 'Who is performing this inspection?',
    dateLabel: 'Audit date',
    categoryLabel: 'Category',
    detailsButton: 'Details checklist',
    oshaButton: 'OSHA reference',
    voiceButton: 'Voice note',
    voiceRecording: 'Stop voice note',
    notesPlaceholder: 'Notes, conditions, or corrective actions…',
    initialsLabel: 'Initials',
    addPhotoButton: 'Add photo + markup',
    pass: 'PASS',
    fix: 'FIX',
    na: 'N/A',
    saveButton: 'Save weekly audit',
    saving: 'Saving…',
    loadingAudit: 'Loading audit…',
    detailTitle: 'Checklist for',
    detailStatusLabel: 'Status',
    detailEmpty: 'No detail items configured for this category yet.',
    oshaComing: 'OSHA reference for this category will be added in the next build.',
    addCustomCategory: 'Add custom category',
  },
  es: {
    backToProject: 'Volver al proyecto',
    title: 'Auditoría semanal de seguridad',
    subtitle: '',
    supervisorLabel: 'Supervisor / encargado',
    supervisorPlaceholder: '¿Quién es responsable de este proyecto?',
    inspectorLabel: 'Nombre del inspector',
    inspectorPlaceholder: '¿Quién realiza esta inspección?',
    dateLabel: 'Fecha de la auditoría',
    categoryLabel: 'Categoría',
    detailsButton: 'Lista de verificación',
    oshaButton: 'Referencia OSHA',
    voiceButton: 'Nota de voz',
    voiceRecording: 'Detener nota de voz',
    notesPlaceholder: 'Notas, condiciones o acciones correctivas…',
    initialsLabel: 'Iniciales',
    addPhotoButton: 'Agregar foto + marcado',
    pass: 'APROBADO',
    fix: 'CORREGIR',
    na: 'N/A',
    saveButton: 'Guardar auditoría semanal',
    saving: 'Guardando…',
    loadingAudit: 'Cargando auditoría…',
    detailTitle: 'Lista para',
    detailStatusLabel: 'Estado',
    detailEmpty:
      'Aún no hay ítems configurados para esta categoría.',
    oshaComing:
      'La referencia OSHA para esta categoría se agregará en la próxima versión.',
    addCustomCategory: 'Agregar categoría personalizada',
  },
} as const;

const buildBaseCategories = (): AuditCategoryState[] => {
  return CATEGORY_DEFINITIONS.map((def) => ({
    id: def.id,
    title: def.title,
    description: def.description,
    status: '',
    notes: '',
    initials: '',
    details: {},
  }));
};

const WeeklySafetyAuditScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<WeeklySafetyAuditRoute>();
  const params = route.params || {};

  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const unitId = params.unitId || null;
  const unitName = params.unitName || 'Project';

  const [supervisorName, setSupervisorName] = useState<string>('');
  const [inspectorName, setInspectorName] = useState<string>('');
  const [auditDate, setAuditDate] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );

  const [categories, setCategories] = useState<AuditCategoryState[]>(
    () => buildBaseCategories(),
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [currentAuditId, setCurrentAuditId] = useState<string | null>(
    params.auditId || null,
  );

  const [detailModalCategoryId, setDetailModalCategoryId] =
    useState<string | null>(null);

  const [recordingCategoryId, setRecordingCategoryId] = useState<
    string | null
  >(null);

  useEffect(() => {
    const loadExistingAudit = async () => {
      if (!currentAuditId) {
        return;
      }
      try {
        setLoading(true);
        setError(null);

        const ref = doc(db, 'weeklyAudits', currentAuditId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setLoading(false);
          return;
        }

        const data: any = snap.data();

        if (typeof data.inspectorName === 'string') {
          setInspectorName(data.inspectorName);
        }

        if (typeof data.supervisorName === 'string') {
          setSupervisorName(data.supervisorName);
        }

        if (typeof data.auditDate === 'string') {
          setAuditDate(data.auditDate);
        } else if (
          data.createdAt &&
          typeof data.createdAt.toDate === 'function'
        ) {
          const d = data.createdAt.toDate() as Date;
          setAuditDate(d.toISOString().slice(0, 10));
        }

        let base = buildBaseCategories();

        if (Array.isArray(data.categories)) {
          base = base.map((baseCat) => {
            const found = data.categories.find(
              (c: any) =>
                c &&
                (c.id === baseCat.id ||
                  (c.id === 'ppe_docs' &&
                    (baseCat.id === 'ppe' ||
                      baseCat.id === 'safety_docs'))),
            );
            if (!found) return baseCat;
            return {
              ...baseCat,
              status: (found.status ?? '') as AuditStatus | '',
              notes: found.notes ?? '',
              initials: found.initials ?? '',
              details: found.details ?? {},
            };
          });
        }

        setCategories(base);
      } catch (err) {
        console.error('weekly audit load error:', err);
        setError(
          'Could not load this weekly audit. Check your connection or Firestore rules.',
        );
      } finally {
        setLoading(false);
      }
    };

    void loadExistingAudit();
  }, [currentAuditId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (unitId) {
      navigation.navigate('ProjectDetail', {
        unitId,
        unitName,
      });
    } else {
      navigation.navigate('Units');
    }
  };

  const setCategoryStatus = (id: string, status: AuditStatus) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              status,
            }
          : cat,
      ),
    );
  };

  const setCategoryNotes = (id: string, notes: string) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, notes } : cat)),
    );
  };

  const setCategoryInitials = (id: string, initials: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, initials } : cat,
      ),
    );
  };

  const openDetailModal = (categoryId: string) => {
    setDetailModalCategoryId(categoryId);
  };

  const closeDetailModal = () => {
    setDetailModalCategoryId(null);
  };

  const detailCategory: AuditCategoryState | null = useMemo(() => {
    if (!detailModalCategoryId) return null;
    return (
      categories.find((c) => c.id === detailModalCategoryId) || null
    );
  }, [categories, detailModalCategoryId]);

  const detailItems: CategoryItemDef[] = useMemo(() => {
    if (!detailModalCategoryId) return [];
    return CATEGORY_ITEMS[detailModalCategoryId] || [];
  }, [detailModalCategoryId]);

  const setDetailItemStatus = (
    categoryId: string,
    itemId: string,
    status: AuditStatus,
  ) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          details: {
            ...cat.details,
            [itemId]: status,
          },
        };
      }),
    );
  };

  const handleOpenOshaRef = (categoryId: string) => {
    const url = OSHA_REF_BY_CATEGORY[categoryId];
    if (!url) {
      Alert.alert('SafetyFlow', t.oshaComing);
      return;
    }
    Linking.openURL(url).catch((err) => {
      console.error('open OSHA url error', err);
      Alert.alert('SafetyFlow', 'Could not open OSHA reference.');
    });
  };

  const handleVoiceNotePress = (categoryId: string) => {
    if (recordingCategoryId === categoryId) {
      setRecordingCategoryId(null);
      setCategories((prev) =>
        prev.map((cat) => {
          if (cat.id !== categoryId) return cat;
          const suffix =
            '[Voice note summary will appear here when transcription is wired in.]';
          const notes = cat.notes
            ? cat.notes.includes(suffix)
              ? cat.notes
              : cat.notes + '\n' + suffix
            : suffix;
          return {
            ...cat,
            notes,
          };
        }),
      );
      Alert.alert(
        'SafetyFlow',
        'Voice note captured (preview only). In the live build, audio will be recorded and transcribed here.',
      );
    } else {
      setRecordingCategoryId(categoryId);
    }
  };

  const handleAddPhotoForCategory = async (
    categoryId: string,
    title: string,
  ) => {
    try {
      const { status } =
        await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'SafetyFlow',
          'Camera permission is required to take a photo.',
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        allowsEditing: false,
      });

      if (
        result.canceled ||
        !result.assets ||
        result.assets.length === 0
      ) {
        return;
      }

      const uri = result.assets[0].uri;
      navigation.navigate('PhotoMarkup', {
        unitId: unitId || undefined,
        auditId: currentAuditId || undefined,
        categoryId,
        categoryTitle: title,
        photoUri: uri,
      });
    } catch (err) {
      console.error('add photo error', err);
      Alert.alert('SafetyFlow', 'Could not open camera.');
    }
  };

  const handleAddCustomCategory = () => {
    const id = `custom_${Date.now().toString(36)}`;
    const defaultTitle =
      language === 'es' ? 'Categoría personalizada' : 'Custom category';
    setCategories((prev) => [
      ...prev,
      {
        id,
        title: defaultTitle,
        description: '',
        status: '',
        notes: '',
        initials: '',
        details: {},
      },
    ]);
  };

  const handleRemoveCustomCategory = (categoryId: string) => {
    setCategories((prev) =>
      prev.filter((cat) => cat.id !== categoryId),
    );
    if (recordingCategoryId === categoryId) {
      setRecordingCategoryId(null);
    }
    if (detailModalCategoryId === categoryId) {
      setDetailModalCategoryId(null);
    }
  };

  const handleSave = async () => {
    if (!unitId) {
      Alert.alert(
        'SafetyFlow',
        'Missing project/unit information for this audit.',
      );
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const payload = {
        unitId,
        unitName,
        auditDate,
        inspectorName,
        supervisorName,
        categories: categories.map((cat) => ({
          id: cat.id,
          title: cat.title,
          description: cat.description,
          status: cat.status || '',
          notes: cat.notes,
          initials: cat.initials,
          details: cat.details,
        })),
        createdAt: serverTimestamp(),
      };

      if (currentAuditId) {
        const ref = doc(db, 'weeklyAudits', currentAuditId);
        await setDoc(ref, payload, { merge: true });
      } else {
        const ref = await addDoc(
          collection(db, 'weeklyAudits'),
          payload,
        );
        setCurrentAuditId(ref.id);
      }

      Alert.alert('SafetyFlow', 'Weekly audit saved.');
    } catch (err) {
      console.error('weekly audit save error:', err);
      setError('Could not save this weekly audit.');
      Alert.alert(
        'SafetyFlow',
        'Could not save this weekly audit. Check your connection or Firestore rules.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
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

          <View style={styles.headerCenter}>
            <Text style={styles.screenTitle}>{t.title}</Text>
            {t.subtitle ? (
              <Text style={styles.screenSubtitle}>{t.subtitle}</Text>
            ) : null}
          </View>

          <View style={{ width: 80 }} />
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="#E5E7EB" />
            <Text style={styles.loadingText}>{t.loadingAudit}</Text>
          </View>
        ) : (
          <>
            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.card}>
                <Text style={styles.cardLabel}>
                  {unitName || 'Project'}
                </Text>
                <Text style={styles.cardProjectName}>
                  Weekly safety audit
                </Text>
                <Text style={styles.cardMeta}>
                  {t.dateLabel}: {auditDate}
                </Text>

                <View style={styles.inspectorRow}>
                  <Text style={styles.inspectorLabel}>
                    {t.supervisorLabel}
                  </Text>
                  <TextInput
                    value={supervisorName}
                    onChangeText={setSupervisorName}
                    placeholder={t.supervisorPlaceholder}
                    placeholderTextColor="#6B7280"
                    style={styles.inspectorInput}
                  />
                </View>

                <View style={styles.inspectorRow}>
                  <Text style={styles.inspectorLabel}>
                    {t.inspectorLabel}
                  </Text>
                  <TextInput
                    value={inspectorName}
                    onChangeText={setInspectorName}
                    placeholder={t.inspectorPlaceholder}
                    placeholderTextColor="#6B7280"
                    style={styles.inspectorInput}
                  />
                </View>
              </View>

              {categories.map((cat) => {
                const items = CATEGORY_ITEMS[cat.id] || [];
                const detailCounts = items.reduce(
                  (acc, item) => {
                    const status = cat.details[item.id];
                    if (!status) return acc;
                    return {
                      answered: acc.answered + 1,
                      fix:
                        status === 'FIX'
                          ? acc.fix + 1
                          : acc.fix,
                    };
                  },
                  { answered: 0, fix: 0 },
                );

                const isRecording = recordingCategoryId === cat.id;
                const isCustom = cat.id.startsWith('custom_');

                return (
                  <View key={cat.id} style={styles.categoryCard}>
                    <View style={styles.categoryHeaderRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.categoryTitle}>
                          {cat.title}
                        </Text>
                        {!!cat.description && (
                          <Text style={styles.categoryDescription}>
                            {cat.description}
                          </Text>
                        )}
                      </View>

                      <View style={styles.statusRow}>
                        <TouchableOpacity
                          style={[
                            styles.statusChip,
                            cat.status === 'PASS' &&
                              styles.statusChipPassActive,
                          ]}
                          onPress={() =>
                            setCategoryStatus(cat.id, 'PASS')
                          }
                        >
                          <Text
                            style={[
                              styles.statusChipText,
                              cat.status === 'PASS' &&
                                styles.statusChipTextActiveDark,
                            ]}
                          >
                            {t.pass}
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.statusChip,
                            cat.status === 'FIX' &&
                              styles.statusChipFixActive,
                          ]}
                          onPress={() =>
                            setCategoryStatus(cat.id, 'FIX')
                          }
                        >
                          <Text
                            style={[
                              styles.statusChipText,
                              cat.status === 'FIX' &&
                                styles.statusChipTextActiveDark,
                            ]}
                          >
                            {t.fix}
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.statusChip,
                            cat.status === 'NA' &&
                              styles.statusChipNaActive,
                          ]}
                          onPress={() =>
                            setCategoryStatus(cat.id, 'NA')
                          }
                        >
                          <Text
                            style={[
                              styles.statusChipText,
                              cat.status === 'NA' &&
                                styles.statusChipTextActiveDark,
                            ]}
                          >
                            {t.na}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View style={styles.categoryActionsRow}>
                      <TouchableOpacity
                        style={styles.smallButton}
                        onPress={() => openDetailModal(cat.id)}
                      >
                        <Ionicons
                          name="list-outline"
                          size={14}
                          color="#E5E7EB"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.smallButtonText}>
                          {t.detailsButton}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.smallButton}
                        onPress={() => handleOpenOshaRef(cat.id)}
                      >
                        <Ionicons
                          name="open-outline"
                          size={14}
                          color="#E5E7EB"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.smallButtonText}>
                          {t.oshaButton}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.smallButton,
                          isRecording && styles.smallButtonRecording,
                        ]}
                        onPress={() => handleVoiceNotePress(cat.id)}
                      >
                        <Ionicons
                          name={
                            isRecording
                              ? 'stop-circle-outline'
                              : 'mic-outline'
                          }
                          size={14}
                          color={isRecording ? '#F97373' : '#E5E7EB'}
                          style={{ marginRight: 4 }}
                        />
                        <Text
                          style={[
                            styles.smallButtonText,
                            isRecording &&
                              styles.smallButtonRecordingText,
                          ]}
                        >
                          {isRecording
                            ? t.voiceRecording
                            : t.voiceButton}
                        </Text>
                      </TouchableOpacity>

                      {isCustom && (
                        <TouchableOpacity
                          style={[styles.smallButton, styles.removeButton]}
                          onPress={() =>
                            handleRemoveCustomCategory(cat.id)
                          }
                        >
                          <Ionicons
                            name="trash-outline"
                            size={14}
                            color="#FCA5A5"
                            style={{ marginRight: 4 }}
                          />
                          <Text style={styles.removeButtonText}>
                            Remove
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>

                    {detailCounts.answered > 0 && (
                      <Text style={styles.detailSummaryText}>
                        {detailCounts.answered} checklist items recorded,{' '}
                        {detailCounts.fix} marked FIX.
                      </Text>
                    )}

                    <TextInput
                      value={cat.notes}
                      onChangeText={(text) =>
                        setCategoryNotes(cat.id, text)
                      }
                      placeholder={t.notesPlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.notesInput}
                      multiline
                      textAlignVertical="top"
                    />

                    <View style={styles.initialsRow}>
                      <Text style={styles.initialsLabel}>
                        {t.initialsLabel}
                      </Text>
                      <TextInput
                        value={cat.initials}
                        onChangeText={(text) =>
                          setCategoryInitials(cat.id, text)
                        }
                        placeholder="AB"
                        placeholderTextColor="#6B7280"
                        style={styles.initialsInput}
                        maxLength={4}
                        autoCapitalize="characters"
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.addPhotoButton}
                      onPress={() =>
                        handleAddPhotoForCategory(cat.id, cat.title)
                      }
                    >
                      <Ionicons
                        name="camera-outline"
                        size={14}
                        color="#FECACA"
                        style={{ marginRight: 6 }}
                      />
                      <Text style={styles.addPhotoButtonText}>
                        {t.addPhotoButton}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}

              <TouchableOpacity
                style={styles.addCustomCategoryButton}
                onPress={handleAddCustomCategory}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={16}
                  color="#E5E7EB"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.addCustomCategoryText}>
                  {t.addCustomCategory}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  saving && styles.saveButtonDisabled,
                ]}
                onPress={handleSave}
                disabled={saving}
              >
                <Text style={styles.saveButtonText}>
                  {saving ? t.saving : t.saveButton}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </>
        )}

        <Modal
          visible={!!detailCategory}
          transparent
          animationType="slide"
          onRequestClose={closeDetailModal}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitle}>
                  {t.detailTitle}{' '}
                  {detailCategory ? detailCategory.title : ''}
                </Text>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={closeDetailModal}
                >
                  <Text style={styles.modalCloseButtonText}>
                    Close
                  </Text>
                </TouchableOpacity>
              </View>

              {detailItems.length === 0 ? (
                <Text style={styles.modalEmptyText}>
                  {t.detailEmpty}
                </Text>
              ) : (
                <ScrollView
                  style={styles.modalScroll}
                  contentContainerStyle={{ paddingBottom: 12 }}
                  showsVerticalScrollIndicator={false}
                >
                  {detailItems.map((item) => {
                    const status =
                      detailCategory?.details[item.id] || '';
                    return (
                      <View
                        key={item.id}
                        style={styles.modalItemRow}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={styles.modalItemLabel}>
                            {item.label}
                          </Text>
                        </View>
                        <View style={styles.modalStatusRow}>
                          <TouchableOpacity
                            style={[
                              styles.modalStatusChip,
                              status === 'PASS' &&
                                styles.modalStatusPassActive,
                            ]}
                            onPress={() =>
                              detailCategory &&
                              setDetailItemStatus(
                                detailCategory.id,
                                item.id,
                                'PASS',
                              )
                            }
                          >
                            <Text
                              style={[
                                styles.modalStatusText,
                                status === 'PASS' &&
                                  styles.modalStatusTextActive,
                              ]}
                            >
                              {t.pass}
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[
                              styles.modalStatusChip,
                              status === 'FIX' &&
                                styles.modalStatusFixActive,
                            ]}
                            onPress={() =>
                              detailCategory &&
                              setDetailItemStatus(
                                detailCategory.id,
                                item.id,
                                'FIX',
                              )
                            }
                          >
                            <Text
                              style={[
                                styles.modalStatusText,
                                status === 'FIX' &&
                                  styles.modalStatusTextActive,
                              ]}
                            >
                              {t.fix}
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={[
                              styles.modalStatusChip,
                              status === 'NA' &&
                                styles.modalStatusNaActive,
                            ]}
                            onPress={() =>
                              detailCategory &&
                              setDetailItemStatus(
                                detailCategory.id,
                                item.id,
                                'NA',
                              )
                            }
                          >
                            <Text
                              style={[
                                styles.modalStatusText,
                                status === 'NA' &&
                                  styles.modalStatusTextActive,
                              ]}
                            >
                              {t.na}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>
              )}
            </View>
          </View>
        </Modal>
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
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  backText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  screenTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  screenSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 8,
    fontSize: 11,
    color: '#9CA3AF',
  },
  errorText: {
    fontSize: 11,
    color: '#F97373',
    marginBottom: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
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
  },
  cardMeta: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  inspectorRow: {
    marginTop: 8,
  },
  inspectorLabel: {
    fontSize: 11,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  inspectorInput: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 7,
    fontSize: 12,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  categoryCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  categoryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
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
    marginLeft: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginLeft: 4,
    backgroundColor: '#020617',
  },
  statusChipPassActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  statusChipFixActive: {
    backgroundColor: '#F97373',
    borderColor: '#F97373',
  },
  statusChipNaActive: {
    backgroundColor: '#1F2937',
    borderColor: '#4B5563',
  },
  statusChipText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  statusChipTextActiveDark: {
    color: '#022C22',
    fontWeight: '600',
  },
  categoryActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  smallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  smallButtonRecording: {
    borderColor: '#7F1D1D',
    backgroundColor: '#111827',
  },
  smallButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  smallButtonRecordingText: {
    color: '#FCA5A5',
  },
  removeButton: {
    borderColor: '#7F1D1D',
    backgroundColor: '#111827',
  },
  removeButtonText: {
    fontSize: 11,
    color: '#FCA5A5',
  },
  detailSummaryText: {
    marginTop: 6,
    fontSize: 11,
    color: '#F97316',
  },
  notesInput: {
    marginTop: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 8,
    minHeight: 60,
    fontSize: 12,
    color: '#F9FAFB',
    backgroundColor: '#020617',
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
    width: 80,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  addPhotoButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DC2626',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#111827',
  },
  addPhotoButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FECACA',
  },
  addCustomCategoryButton: {
    marginTop: 4,
    marginBottom: 8,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: '#020617',
  },
  addCustomCategoryText: {
    fontSize: 12,
    color: '#E5E7EB',
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 4,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 11,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#022C22',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.9)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  modalCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 12,
    maxHeight: '80%',
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  modalCloseButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
  },
  modalCloseButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  modalEmptyText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  modalScroll: {
    marginTop: 4,
  },
  modalItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalItemLabel: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  modalStatusRow: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  modalStatusChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginLeft: 4,
  },
  modalStatusPassActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  modalStatusFixActive: {
    backgroundColor: '#F97373',
    borderColor: '#F97373',
  },
  modalStatusNaActive: {
    backgroundColor: '#1F2937',
    borderColor: '#4B5563',
  },
  modalStatusText: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  modalStatusTextActive: {
    color: '#022C22',
    fontWeight: '600',
  },
});

export default WeeklySafetyAuditScreen;
