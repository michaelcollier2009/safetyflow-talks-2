import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';
import type { RootStackParamList } from '../navigation/RootNavigator';

type UnitType = 'Construction' | 'GeneralIndustry';
type StatusType = 'Active' | 'Completed';

interface Unit {
  id: string;
  name: string;
  type: UnitType;
  status?: StatusType;
  jobNumber?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  stateCode?: string;
  zip?: string;
  contactName?: string;
  contactPhone?: string;
  supervisorName?: string;
}

type ProjectDetailRoute = RouteProp<RootStackParamList, 'ProjectDetail'>;

interface AuditMetrics {
  totalAudits: number;
  openItems: number;
  lastAuditLabel: string | null;
}

const STRINGS = {
  en: {
    backToProjects: 'Back to projects',
    title: 'Project dashboard',
    projectOverviewTitle: 'Project overview',
    typeConstruction: 'Construction project',
    typeGeneralIndustry: 'General-industry company / department',
    labelJobNumber: 'Job number',
    labelAddress: 'Address',
    labelContact: 'Primary contact',
    labelSupervisor: 'Responsible supervisor',
    labelStatus: 'Status',
    statusActive: 'Active',
    statusCompleted: 'Completed',

    safetySnapshotTitle: 'Safety snapshot',
    safetySnapshotBody:
      'High-level view of weekly safety audits and open items on this project.',
    safetyMetricAudits: 'Weekly audits logged',
    safetyMetricOpenItems: 'Open items',
    safetyMetricLastAudit: 'Last audit',
    safetyMetricNotAvailable: 'Not yet recorded',

    weeklyTrainingsTitle: 'Weekly safety trainings',
    weeklyTrainingsBody:
      'Log this week’s safety training and keep a signed record tied to this project.',
    weeklyTrainingsNew: 'New weekly safety training',
    weeklyTrainingsSaved: 'Open saved trainings',

    weeklyAuditsTitle: 'Weekly safety audits',
    weeklyAuditsBody:
      'Capture one structured inspection per week with pass / needs-fix and notes per category.',
    weeklyAuditsNew: 'New weekly safety audit',
    weeklyAuditsSaved: 'Open saved audits',

    nearMissTitle: 'Near misses & corrective actions',
    nearMissBody:
      'Capture close calls before they become incidents. Each near miss can be tied to a corrective action and follow-up.',
    nearMissButton: 'Log near miss / corrective action',

    orientationTitle: 'Jobsite safety orientation',
    orientationBody:
      'Run project-specific orientations by safety focus (OSHA construction, general industry, MSHA, HSE, OHS) and store signed records under each worker.',
    orientationNew: 'Run jobsite orientation',
    orientationSaved: 'Open saved orientations',

    permitsTitle: 'Permits & high-risk work',
    permitsBody:
      'Confined space entries, hot work permits, and other high-risk authorizations linked back to this project for documentation and audits.',
    permitsSoon:
      'Permit forms, gas readings, fire watch logs, and print/export will be wired here in the next build.',

    loadingProject: 'Loading project…',
    loadingSnapshot: 'Loading safety snapshot…',
    unknownProject: 'Project / unit',
  },
  es: {
    backToProjects: 'Volver a proyectos',
    title: 'Panel del proyecto',
    projectOverviewTitle: 'Resumen del proyecto',
    typeConstruction: 'Proyecto de construcción',
    typeGeneralIndustry: 'Empresa / departamento de industria general',
    labelJobNumber: 'Número de obra',
    labelAddress: 'Dirección',
    labelContact: 'Contacto principal',
    labelSupervisor: 'Supervisor responsable',
    labelStatus: 'Estado',
    statusActive: 'Activo',
    statusCompleted: 'Completado',

    safetySnapshotTitle: 'Resumen de seguridad',
    safetySnapshotBody:
      'Vista general de las auditorías semanales y los puntos abiertos de este proyecto.',
    safetyMetricAudits: 'Auditorías semanales',
    safetyMetricOpenItems: 'Puntos abiertos',
    safetyMetricLastAudit: 'Última auditoría',
    safetyMetricNotAvailable: 'Aún sin registros',

    weeklyTrainingsTitle: 'Capacitaciones semanales de seguridad',
    weeklyTrainingsBody:
      'Registra la capacitación semanal y conserva evidencia firmada vinculada a este proyecto.',
    weeklyTrainingsNew: 'Nueva capacitación semanal',
    weeklyTrainingsSaved: 'Abrir capacitaciones guardadas',

    weeklyAuditsTitle: 'Auditorías semanales de seguridad',
    weeklyAuditsBody:
      'Registra una inspección estructurada por semana con estado y notas por categoría.',
    weeklyAuditsNew: 'Nueva auditoría semanal',
    weeklyAuditsSaved: 'Abrir auditorías guardadas',

    nearMissTitle: 'Casi accidentes y acciones correctivas',
    nearMissBody:
      'Registra los “casi accidentes” antes de que se conviertan en incidentes. Cada reporte puede tener una acción correctiva y seguimiento.',
    nearMissButton: 'Registrar casi accidente / acción correctiva',

    orientationTitle: 'Orientación de seguridad en obra',
    orientationBody:
      'Aplica orientaciones específicas por enfoque de seguridad (OSHA construcción, industria general, MSHA, HSE, OHS) y guarda los registros firmados por trabajador.',
    orientationNew: 'Iniciar orientación en obra',
    orientationSaved: 'Abrir orientaciones guardadas',

    permitsTitle: 'Permisos y trabajos de alto riesgo',
    permitsBody:
      'Entradas a espacio confinado, permisos de trabajo en caliente y otros trabajos de alto riesgo vinculados a este proyecto para auditoría y documentación.',
    permitsSoon:
      'Los formularios de permisos, lecturas de gases, registros de vigía y exportación se conectarán aquí en la próxima versión.',

    loadingProject: 'Cargando proyecto…',
    loadingSnapshot: 'Cargando resumen de seguridad…',
    unknownProject: 'Proyecto / unidad',
  },
} as const;

const computeOpenItemsFromCategories = (categories: any): number => {
  if (!categories) return 0;

  let open = 0;

  if (Array.isArray(categories)) {
    for (const c of categories) {
      const statusRaw = (c?.status ?? '').toString().toUpperCase();
      if (statusRaw === 'FIX' || statusRaw === 'NEEDS_FIX') {
        open += 1;
      }
    }
    return open;
  }

  if (typeof categories === 'object') {
    for (const key of Object.keys(categories)) {
      const cat = categories[key];
      if (!cat) continue;
      const statusRaw = (cat.status ?? '').toString().toLowerCase();
      if (statusRaw === 'needs_fix' || statusRaw === 'fix') {
        open += 1;
      }
    }
  }

  return 0;
};

const ProjectDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<ProjectDetailRoute>();
  const params = route.params;

  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const unitId = params?.unitId;
  const fallbackUnitName = params?.unitName;
  const fallbackUnitType = params?.unitType as UnitType | undefined;
  const fallbackJobNumber = params?.jobNumber;
  const fallbackJobAddress = params?.jobAddress;
  const fallbackContactName = params?.jobContactName;
  const fallbackContactPhone = params?.jobContactPhone;

  const [unit, setUnit] = useState<Unit | null>(null);
  const [loadingUnit, setLoadingUnit] = useState<boolean>(true);

  const [metrics, setMetrics] = useState<AuditMetrics>({
    totalAudits: 0,
    openItems: 0,
    lastAuditLabel: null,
  });
  const [loadingMetrics, setLoadingMetrics] = useState<boolean>(false);

  const effectiveName = useMemo(() => {
    if (unit?.name) return unit.name;
    if (fallbackUnitName) return fallbackUnitName;
    return t.unknownProject;
  }, [unit?.name, fallbackUnitName, t.unknownProject]);

  useEffect(() => {
    const loadUnit = async () => {
      if (!unitId) {
        setUnit(null);
        setLoadingUnit(false);
        return;
      }

      try {
        setLoadingUnit(true);
        const ref = doc(db, 'units', unitId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setUnit(
            fallbackUnitName
              ? {
                  id: unitId,
                  name: fallbackUnitName,
                  type: fallbackUnitType || 'Construction',
                  status: 'Active',
                  jobNumber: fallbackJobNumber,
                  addressLine1: fallbackJobAddress,
                  city: '',
                  stateCode: '',
                  zip: '',
                  contactName: fallbackContactName,
                  contactPhone: fallbackContactPhone,
                  supervisorName: '',
                }
              : null,
          );
        } else {
          const data: any = snap.data();
          setUnit({
            id: snap.id,
            name: data.name ?? fallbackUnitName ?? t.unknownProject,
            type:
              data.type === 'GeneralIndustry'
                ? 'GeneralIndustry'
                : 'Construction',
            status: data.status === 'Completed' ? 'Completed' : 'Active',
            jobNumber: data.jobNumber ?? fallbackJobNumber ?? '',
            addressLine1:
              data.addressLine1 ?? data.address ?? fallbackJobAddress ?? '',
            addressLine2: data.addressLine2 ?? '',
            city: data.city ?? '',
            stateCode: data.state ?? '',
            zip: data.zip ?? '',
            contactName:
              data.primaryContactName ??
              data.contactName ??
              fallbackContactName ??
              '',
            contactPhone:
              data.primaryContactPhone ??
              data.contactPhone ??
              fallbackContactPhone ??
              '',
            supervisorName:
              data.supervisorName ??
              data.superintendentName ??
              data.supervisor ??
              data.pmName ??
              '',
          });
        }
      } catch (err) {
        console.error('Error loading project/unit', err);
      } finally {
        setLoadingUnit(false);
      }
    };

    void loadUnit();
  }, [
    unitId,
    fallbackUnitName,
    fallbackUnitType,
    fallbackJobNumber,
    fallbackJobAddress,
    fallbackContactName,
    fallbackContactPhone,
    t.unknownProject,
  ]);

  useEffect(() => {
    const loadMetrics = async () => {
      if (!unitId) {
        setMetrics({
          totalAudits: 0,
          openItems: 0,
          lastAuditLabel: null,
        });
        return;
      }

      try {
        setLoadingMetrics(true);

        const auditsRef = collection(db, 'weeklyAudits');
        const qRef = query(auditsRef, where('unitId', '==', unitId));
        const snap = await getDocs(qRef);

        let total = 0;
        let openItems = 0;
        let lastAuditDate: Date | null = null;

        snap.forEach((docSnap) => {
          total += 1;
          const data: any = docSnap.data();

          const openFromDoc =
            typeof data.openItemsCount === 'number'
              ? data.openItemsCount
              : computeOpenItemsFromCategories(data.categories);
          openItems += openFromDoc;

          let d: Date | null = null;
          if (typeof data.auditDate === 'string') {
            const parsed = new Date(data.auditDate);
            if (!Number.isNaN(parsed.getTime())) {
              d = parsed;
            }
          } else if (
            data.createdAt &&
            typeof data.createdAt.toDate === 'function'
          ) {
            d = data.createdAt.toDate();
          }

          if (d && (!lastAuditDate || d > lastAuditDate)) {
            lastAuditDate = d;
          }
        });

        let lastAuditLabel: string | null = null;
        if (lastAuditDate) {
          const d: Date = lastAuditDate;
          lastAuditLabel = d.toLocaleDateString();
        }

        setMetrics({
          totalAudits: total,
          openItems,
          lastAuditLabel,
        });
      } catch (err) {
        console.error('Error loading safety audit metrics', err);
        setMetrics({
          totalAudits: 0,
          openItems: 0,
          lastAuditLabel: null,
        });
      } finally {
        setLoadingMetrics(false);
      }
    };

    void loadMetrics();
  }, [unitId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const handleNewTraining = () => {
    navigation.navigate('NewMeeting', {
      unitId,
      unitName: effectiveName,
      unitType: unit?.type ?? fallbackUnitType ?? 'Construction',
      jobNumber: unit?.jobNumber ?? fallbackJobNumber ?? '',
      jobAddress: unit?.addressLine1 ?? fallbackJobAddress ?? '',
      jobContactName: unit?.contactName ?? fallbackContactName ?? '',
      jobContactPhone: unit?.contactPhone ?? fallbackContactPhone ?? '',
      jobZip: unit?.zip ?? undefined,
    });
  };

  const handleSavedTrainings = () => {
    navigation.navigate('SavedTrainings', {
      unitId: unitId,
      unitName: effectiveName,
    });
  };

  const handleNewAudit = () => {
    navigation.navigate('WeeklySafetyAudit', {
      unitId,
      unitName: effectiveName,
      unitType: unit?.type ?? fallbackUnitType,
      jobNumber: unit?.jobNumber ?? fallbackJobNumber,
      jobAddress: unit?.addressLine1 ?? fallbackJobAddress,
      jobContactName: unit?.contactName ?? fallbackContactName,
      jobContactPhone: unit?.contactPhone ?? fallbackContactPhone,
      jobZip: unit?.zip ?? undefined,
    });
  };

  const handleSavedAudits = () => {
    navigation.navigate('SavedAudits', {
      unitId,
      unitName: effectiveName,
    });
  };

  const handleNearMiss = () => {
    if (!unitId) return;
    navigation.navigate('NearMiss', {
      unitId,
      unitName: effectiveName,
    });
  };

  const handleNewOrientation = () => {
    navigation.navigate('Orientation', {
      unitId,
      unitName: effectiveName,
      unitType: unit?.type ?? fallbackUnitType ?? 'Construction',
      jobNumber: unit?.jobNumber ?? fallbackJobNumber ?? '',
      jobAddress: unit?.addressLine1 ?? fallbackJobAddress ?? '',
      jobContactName: unit?.contactName ?? fallbackContactName ?? '',
      jobContactPhone: unit?.contactPhone ?? fallbackContactPhone ?? '',
      jobZip: unit?.zip ?? undefined,
    });
  };

  const handleSavedOrientations = () => {
    navigation.navigate('SavedOrientations', {
      unitId,
      unitName: effectiveName,
    });
  };

  const renderProjectOverview = () => {
    if (loadingUnit) {
      return (
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>
              {t.projectOverviewTitle}
            </Text>
          </View>
          <View style={styles.cardBody}>
            <ActivityIndicator color="#E5E7EB" />
            <Text style={styles.cardBodyText}>
              {t.loadingProject}
            </Text>
          </View>
        </View>
      );
    }

    const displayName = effectiveName;
    const typeLabel =
      unit?.type === 'GeneralIndustry'
        ? t.typeGeneralIndustry
        : t.typeConstruction;
    const status =
      unit?.status === 'Completed'
        ? t.statusCompleted
        : t.statusActive;

    const addressLines: string[] = [];
    if (unit?.addressLine1) addressLines.push(unit.addressLine1);
    if (unit?.city || unit?.stateCode || unit?.zip) {
      const cityStateZip = [
        unit.city || '',
        unit.stateCode || '',
        unit.zip || '',
      ]
        .filter(Boolean)
        .join(', ');
      if (cityStateZip) addressLines.push(cityStateZip);
    }

    const contactLine = unit?.contactName || unit?.contactPhone
      ? [unit.contactName, unit.contactPhone]
          .filter(Boolean)
          .join(' • ')
      : '';

    const supervisorLine = unit?.supervisorName
      ? unit.supervisorName
      : '';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{t.projectOverviewTitle}</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.projectName}>{displayName}</Text>
          <Text style={styles.projectType}>{typeLabel}</Text>

          {unit?.jobNumber ? (
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>
                {t.labelJobNumber}:{' '}
              </Text>
              <Text style={styles.metaValue}>{unit.jobNumber}</Text>
            </Text>
          ) : null}

          {addressLines.length > 0 ? (
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>
                {t.labelAddress}:{' '}
              </Text>
              <Text style={styles.metaValue}>
                {addressLines.join('\n')}
              </Text>
            </Text>
          ) : null}

          {contactLine ? (
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>
                {t.labelContact}:{' '}
              </Text>
              <Text style={styles.metaValue}>{contactLine}</Text>
            </Text>
          ) : null}

          {supervisorLine ? (
            <Text style={styles.metaLine}>
              <Text style={styles.metaLabel}>
                {t.labelSupervisor}:{' '}
              </Text>
              <Text style={styles.metaValue}>{supervisorLine}</Text>
            </Text>
          ) : null}

          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>
              {t.labelStatus}:{' '}
            </Text>
            <Text style={styles.metaValue}>{status}</Text>
          </Text>
        </View>
      </View>
    );
  };

  const renderSafetySnapshot = () => {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{t.safetySnapshotTitle}</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.cardBodyText}>
            {t.safetySnapshotBody}
          </Text>

          {loadingMetrics ? (
            <View style={styles.metricsLoadingRow}>
              <ActivityIndicator color="#E5E7EB" />
              <Text style={styles.metricsLoadingText}>
                {t.loadingSnapshot}
              </Text>
            </View>
          ) : (
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>
                  {t.safetyMetricAudits}
                </Text>
                <Text style={styles.metricValue}>
                  {metrics.totalAudits}
                </Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>
                  {t.safetyMetricOpenItems}
                </Text>
                <Text style={styles.metricValue}>
                  {metrics.openItems}
                </Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>
                  {t.safetyMetricLastAudit}
                </Text>
                <Text style={styles.metricValue}>
                  {metrics.lastAuditLabel ??
                    t.safetyMetricNotAvailable}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>
    );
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
            <Text style={styles.backText}>{t.backToProjects}</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.screenTitle}>{t.title}</Text>
          </View>

          <View style={{ width: 80 }} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {renderProjectOverview()}

          {renderSafetySnapshot()}

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>
                {t.weeklyTrainingsTitle}
              </Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardBodyText}>
                {t.weeklyTrainingsBody}
              </Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleNewTraining}
                >
                  <Text style={styles.primaryButtonText}>
                    {t.weeklyTrainingsNew}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleSavedTrainings}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t.weeklyTrainingsSaved}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>
                {t.weeklyAuditsTitle}
              </Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardBodyText}>
                {t.weeklyAuditsBody}
              </Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleNewAudit}
                >
                  <Text style={styles.primaryButtonText}>
                    {t.weeklyAuditsNew}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleSavedAudits}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t.weeklyAuditsSaved}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{t.nearMissTitle}</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardBodyText}>{t.nearMissBody}</Text>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleNearMiss}
              >
                <Text style={styles.primaryButtonText}>
                  {t.nearMissButton}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>
                {t.orientationTitle}
              </Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardBodyText}>
                {t.orientationBody}
              </Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleNewOrientation}
                >
                  <Text style={styles.primaryButtonText}>
                    {t.orientationNew}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleSavedOrientations}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t.orientationSaved}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{t.permitsTitle}</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardBodyText}>{t.permitsBody}</Text>
              <Text style={styles.soonText}>{t.permitsSoon}</Text>
            </View>
          </View>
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
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  cardBody: {
    marginTop: 4,
  },
  cardBodyText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  projectType: {
    fontSize: 11,
    color: '#A5B4FC',
    marginTop: 2,
    marginBottom: 6,
  },
  metaLine: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  metaLabel: {
    fontWeight: '600',
  },
  metaValue: {
    fontWeight: '400',
  },
  metricsLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  metricsLoadingText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  metricsRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  metricBox: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#020617',
  },
  metricLabel: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  metricValue: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 8,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 9,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 9,
    alignItems: 'center',
    backgroundColor: '#020617',
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  soonText: {
    marginTop: 4,
    fontSize: 11,
    color: '#A5B4FC',
  },
});

export default ProjectDetailScreen;
