import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { doc, getDoc } from 'firebase/firestore';
import { Ionicons } from '@expo/vector-icons';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';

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
}

const STRINGS = {
  en: {
    headerBack: 'Back to projects',
    headerDashboard: 'Back to dashboard',
    title: 'Project overview',
    trainingCardTitle: 'Weekly safety trainings',
    trainingCardBody:
      'Start a new weekly safety training for this project. Each saved header becomes documentation for inspections and internal records.',
    startTraining: 'New weekly safety training',
    savedTrainingsTitle: 'Saved trainings (coming soon)',
    savedTrainingsBody:
      'You’ll soon be able to see a full history of weekly trainings for this project here.',
    contactTitle: 'Key project details',
    labelJobNumber: 'Job number',
    labelAddress: 'Address',
    labelContact: 'Primary contact',
    labelStatus: 'Status',
    statusActive: 'Active',
    statusCompleted: 'Completed',
    typeConstruction: 'Construction project',
    typeGeneralIndustry: 'General-industry company / department',
    loading: 'Loading project…',
    notFound: 'Project not found. It may have been deleted.',
  },
  es: {
    headerBack: 'Volver a proyectos',
    headerDashboard: 'Volver al panel',
    title: 'Resumen del proyecto',
    trainingCardTitle: 'Capacitaciones semanales de seguridad',
    trainingCardBody:
      'Inicia una nueva capacitación semanal de seguridad para este proyecto. Cada registro guardado será documentación para inspecciones y auditorías internas.',
    startTraining: 'Nueva capacitación semanal',
    savedTrainingsTitle: 'Capacitaciones guardadas (próximamente)',
    savedTrainingsBody:
      'Muy pronto podrás ver aquí el historial completo de las capacitaciones semanales de este proyecto.',
    contactTitle: 'Datos clave del proyecto',
    labelJobNumber: 'Número de obra',
    labelAddress: 'Dirección',
    labelContact: 'Contacto principal',
    labelStatus: 'Estado',
    statusActive: 'Activo',
    statusCompleted: 'Completado',
    typeConstruction: 'Proyecto de construcción',
    typeGeneralIndustry: 'Empresa / departamento de industria general',
    loading: 'Cargando proyecto…',
    notFound: 'Proyecto no encontrado. Es posible que haya sido eliminado.',
  },
} as const;

const UnitDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const unitId: string | undefined = route.params?.unitId;

  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUnit = async () => {
      if (!unitId) {
        setLoading(false);
        return;
      }
      try {
        const ref = doc(db, 'units', unitId);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          setUnit(null);
        } else {
          const data: any = snap.data();
          setUnit({
            id: snap.id,
            name: data.name ?? 'Untitled project',
            type:
              data.type === 'GeneralIndustry'
                ? 'GeneralIndustry'
                : 'Construction',
            status: data.status === 'Completed' ? 'Completed' : 'Active',
            jobNumber: data.jobNumber ?? '',
            addressLine1: data.addressLine1 ?? '',
            addressLine2: data.addressLine2 ?? '',
            city: data.city ?? '',
            stateCode: data.state ?? '',
            zip: data.zip ?? '',
            contactName:
              data.primaryContactName ?? data.contactName ?? '',
            contactPhone:
              data.primaryContactPhone ?? data.contactPhone ?? '',
          });
        }
      } catch (e) {
        console.error('Error loading unit', e);
        setUnit(null);
      } finally {
        setLoading(false);
      }
    };

    loadUnit();
  }, [unitId]);

  const formatAddress = () => {
    if (!unit) return '';
    const parts: string[] = [];
    if (unit.addressLine1) parts.push(unit.addressLine1);
    if (unit.addressLine2) parts.push(unit.addressLine2);
    const cityStateZip = [unit.city, unit.stateCode, unit.zip]
      .filter(Boolean)
      .join(' ');
    if (cityStateZip) parts.push(cityStateZip);
    return parts.join(', ');
  };

  const goToNewTraining = () => {
    if (!unit) return;
    navigation.navigate('NewMeeting', { unitId: unit.id });
  };

  const goBackToProjects = () => {
    navigation.goBack();
  };

  const goBackToDashboard = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top header row */}
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.topButton}
            onPress={goBackToProjects}
          >
            <Ionicons name="chevron-back" size={18} color="#E5E7EB" />
            <Text style={styles.topButtonText}>{t.headerBack}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.topButton}
            onPress={goBackToDashboard}
          >
            <Ionicons name="home-outline" size={18} color="#E5E7EB" />
            <Text style={styles.topButtonText}>{t.headerDashboard}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator color="#E5E7EB" />
              <Text style={styles.loadingText}>{t.loading}</Text>
            </View>
          ) : !unit ? (
            <View style={styles.loadingBox}>
              <Text style={styles.loadingText}>{t.notFound}</Text>
            </View>
          ) : (
            <>
              {/* Title */}
              <View style={styles.headerBlock}>
                <Text style={styles.unitName}>{unit.name}</Text>
                <Text style={styles.unitTag}>
                  {unit.type === 'Construction'
                    ? t.typeConstruction
                    : t.typeGeneralIndustry}
                </Text>
              </View>

              {/* Project details */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{t.contactTitle}</Text>

                {unit.jobNumber ? (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>
                      {t.labelJobNumber}
                    </Text>
                    <Text style={styles.detailValue}>
                      {unit.jobNumber}
                    </Text>
                  </View>
                ) : null}

                {formatAddress() ? (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>
                      {t.labelAddress}
                    </Text>
                    <Text style={styles.detailValue}>
                      {formatAddress()}
                    </Text>
                  </View>
                ) : null}

                {unit.contactName ? (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>
                      {t.labelContact}
                    </Text>
                    <Text style={styles.detailValue}>
                      {unit.contactName}
                      {unit.contactPhone
                        ? ` · ${unit.contactPhone}`
                        : ''}
                    </Text>
                  </View>
                ) : null}

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t.labelStatus}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      unit.status === 'Completed'
                        ? styles.statusPillCompleted
                        : styles.statusPillActive,
                    ]}
                  >
                    <Text style={styles.statusPillText}>
                      {unit.status === 'Completed'
                        ? t.statusCompleted
                        : t.statusActive}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Training actions */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>
                  {t.trainingCardTitle}
                </Text>
                <Text style={styles.cardBody}>
                  {t.trainingCardBody}
                </Text>

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={goToNewTraining}
                >
                  <Ionicons
                    name="calendar-outline"
                    size={18}
                    color="#022C22"
                  />
                  <Text style={styles.primaryButtonText}>
                    {t.startTraining}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Saved trainings placeholder */}
              <View style={styles.cardMuted}>
                <Text style={styles.cardTitle}>
                  {t.savedTrainingsTitle}
                </Text>
                <Text style={styles.cardBody}>
                  {t.savedTrainingsBody}
                </Text>
              </View>
            </>
          )}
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
    paddingTop: Platform.OS === 'ios' ? 8 : 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  topButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  topButtonText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  loadingBox: {
    marginTop: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    fontSize: 12,
    color: '#9CA3AF',
  },
  headerBlock: {
    marginBottom: 12,
  },
  unitName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  unitTag: {
    marginTop: 4,
    fontSize: 12,
    color: '#9CA3AF',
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
  cardMuted: {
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
    marginBottom: 4,
  },
  cardBody: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    marginTop: 6,
  },
  detailLabel: {
    width: 110,
    fontSize: 12,
    color: '#9CA3AF',
  },
  detailValue: {
    flex: 1,
    fontSize: 12,
    color: '#E5E7EB',
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusPillActive: {
    backgroundColor: '#022C22',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  statusPillCompleted: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  statusPillText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  primaryButton: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  primaryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default UnitDetailScreen;
