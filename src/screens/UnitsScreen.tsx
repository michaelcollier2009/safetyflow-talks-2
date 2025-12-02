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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';

type UnitType = 'Construction' | 'GeneralIndustry';
type StatusType = 'Active' | 'Completed';

interface Unit {
  id: string;
  name: string;
  type: UnitType;
  jobNumber?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  zip?: string;
  primaryContactName?: string;
  primaryContactPhone?: string;
  status?: StatusType;
}

const STRINGS = {
  en: {
    backToDashboard: 'Back to dashboard',
    title: 'Projects & departments',
    subtitle:
      'Lock every weekly safety training to a specific job or department for clean documentation.',
    addNew: 'Add project / department',
    editExisting: 'Edit project / department',
    nameLabel: 'Project / company name',
    typeLabel: 'Type',
    typeConstruction: 'Construction',
    typeGeneralIndustry: 'General industry',
    jobNumberLabel: 'Job number',
    address1Label: 'Address line 1',
    cityLabel: 'City',
    stateLabel: 'State',
    zipLabel: 'ZIP',
    contactNameLabel: 'Primary contact name',
    contactPhoneLabel: 'Primary contact phone',
    statusLabel: 'Status',
    statusActive: 'Active',
    statusCompleted: 'Completed',
    save: 'Save',
    cancel: 'Cancel',
    searchPlaceholder: 'Search by name or job number',
    openProject: 'Open project',
    edit: 'Edit',
    delete: 'Delete',
    deleteConfirmTitle: 'Confirm delete',
    deleteConfirmText:
      'Delete this project/department from SafetyFlow? This does not remove past trainings, only the project record.',
    deleteConfirmYes: 'Yes, delete',
    deleteConfirmNo: 'No, keep it',
    emptyText: 'No projects or departments yet. Add your first one above.',
    errorRequiredName: 'Name is required.',
    errorSave: 'Error saving project. Please try again.',
    errorDelete: 'Error deleting project. Please try again.',
  },
  es: {
    backToDashboard: 'Volver al panel',
    title: 'Proyectos y departamentos',
    subtitle:
      'Vincula cada charla semanal de seguridad a una obra o departamento específico para documentación clara.',
    addNew: 'Agregar proyecto / departamento',
    editExisting: 'Editar proyecto / departamento',
    nameLabel: 'Nombre del proyecto / empresa',
    typeLabel: 'Tipo',
    typeConstruction: 'Construcción',
    typeGeneralIndustry: 'Industria general',
    jobNumberLabel: 'Número de obra',
    address1Label: 'Dirección (línea 1)',
    cityLabel: 'Ciudad',
    stateLabel: 'Estado / provincia',
    zipLabel: 'Código postal',
    contactNameLabel: 'Contacto principal',
    contactPhoneLabel: 'Teléfono de contacto',
    statusLabel: 'Estado',
    statusActive: 'Activo',
    statusCompleted: 'Completado',
    save: 'Guardar',
    cancel: 'Cancelar',
    searchPlaceholder: 'Buscar por nombre o número de obra',
    openProject: 'Abrir proyecto',
    edit: 'Editar',
    delete: 'Eliminar',
    deleteConfirmTitle: 'Confirmar eliminación',
    deleteConfirmText:
      '¿Eliminar este proyecto/departamento de SafetyFlow? No se borran las capacitaciones pasadas, solo el registro del proyecto.',
    deleteConfirmYes: 'Sí, eliminar',
    deleteConfirmNo: 'No, conservar',
    emptyText:
      'Aún no hay proyectos ni departamentos. Agrega el primero arriba.',
    errorRequiredName: 'El nombre es obligatorio.',
    errorSave: 'Error al guardar el proyecto. Intenta nuevamente.',
    errorDelete: 'Error al eliminar el proyecto. Intenta nuevamente.',
  },
} as const;

const formatPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  const len = digits.length;
  if (len === 0) return '';
  if (len < 4) return `(${digits}`;
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

const UnitsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<UnitType>('Construction');
  const [formJobNumber, setFormJobNumber] = useState('');
  const [formAddress1, setFormAddress1] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formState, setFormState] = useState('');
  const [formZip, setFormZip] = useState('');
  const [formContactName, setFormContactName] = useState('');
  const [formContactPhone, setFormContactPhone] = useState('');
  const [formStatus, setFormStatus] = useState<StatusType>('Active');
  const [formSaving, setFormSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Unit | null>(null);
  const [deleteWorking, setDeleteWorking] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadUnits = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'units'));
      const list: Unit[] = snap.docs.map((d) => {
        const data: any = d.data();
        return {
          id: d.id,
          name: data.name ?? '',
          type: (data.type as UnitType) ?? 'Construction',
          jobNumber: data.jobNumber ?? '',
          addressLine1: data.addressLine1 ?? data.address ?? '',
          city: data.city ?? '',
          state: data.state ?? '',
          zip: data.zip ?? '',
          primaryContactName: data.primaryContactName ?? data.contactName ?? '',
          primaryContactPhone:
            data.primaryContactPhone ?? data.contactPhone ?? '',
          status: (data.status as StatusType) ?? 'Active',
        };
      });
      list.sort((a, b) => a.name.localeCompare(b.name));
      setUnits(list);
    } catch (e) {
      console.error('Error loading units', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUnits();
  }, []);

  const filteredUnits = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return units;
    return units.filter((u) => {
      const haystack = `${u.name} ${u.jobNumber ?? ''}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [units, searchTerm]);

  const resetForm = () => {
    setEditingUnitId(null);
    setFormName('');
    setFormType('Construction');
    setFormJobNumber('');
    setFormAddress1('');
    setFormCity('');
    setFormState('');
    setFormZip('');
    setFormContactName('');
    setFormContactPhone('');
    setFormStatus('Active');
    setFormError(null);
  };

  const openNewForm = () => {
    resetForm();
    setFormVisible(true);
  };

  const openEditForm = (unit: Unit) => {
    setEditingUnitId(unit.id);
    setFormName(unit.name);
    setFormType(unit.type);
    setFormJobNumber(unit.jobNumber ?? '');
    setFormAddress1(unit.addressLine1 ?? '');
    setFormCity(unit.city ?? '');
    setFormState(unit.state ?? '');
    setFormZip(unit.zip ?? '');
    setFormContactName(unit.primaryContactName ?? '');
    setFormContactPhone(unit.primaryContactPhone ?? '');
    setFormStatus(unit.status ?? 'Active');
    setFormError(null);
    setFormVisible(true);
  };

  const handleSave = async () => {
    setFormError(null);
    if (!formName.trim()) {
      setFormError(t.errorRequiredName);
      return;
    }

    setFormSaving(true);
    try {
      const payload: any = {
        name: formName.trim(),
        type: formType,
        jobNumber: formJobNumber.trim() || null,
        addressLine1: formAddress1.trim() || null,
        city: formCity.trim() || null,
        state: formState.trim() || null,
        zip: formZip.trim() || null,
        primaryContactName: formContactName.trim() || null,
        primaryContactPhone: formContactPhone.trim() || null,
        status: formStatus,
        updatedAt: serverTimestamp(),
      };

      if (editingUnitId) {
        const ref = doc(db, 'units', editingUnitId);
        await updateDoc(ref, payload);
      } else {
        await addDoc(collection(db, 'units'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      }

      await loadUnits();
      setFormVisible(false);
      resetForm();
    } catch (e) {
      console.error('Error saving unit', e);
      setFormError(t.errorSave);
    } finally {
      setFormSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteError(null);
    setDeleteWorking(true);
    try {
      const ref = doc(db, 'units', deleteTarget.id);
      await deleteDoc(ref);
      await loadUnits();
      setDeleteTarget(null);
    } catch (e) {
      console.error('Error deleting unit', e);
      setDeleteError(t.errorDelete);
    } finally {
      setDeleteWorking(false);
    }
  };

  const navigateBackToDashboard = () => {
    navigation.navigate('Home');
  };

  const handleOpenProject = (unit: Unit) => {
    // Go to the dedicated project page instead of straight into NewMeeting
    navigation.navigate('ProjectDetail', { unitId: unit.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top row */}
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={navigateBackToDashboard}
          >
            <Ionicons name="chevron-back" size={18} color="#E5E7EB" />
            <Text style={styles.backText}>{t.backToDashboard}</Text>
          </TouchableOpacity>
        </View>

        {/* Header */}
        <View style={styles.headerBlock}>
          <Text style={styles.headerTitle}>{t.title}</Text>
          <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
        </View>

        {/* Form card */}
        <View style={styles.formCard}>
          <View style={styles.formHeaderRow}>
            <Text style={styles.formTitle}>
              {editingUnitId ? t.editExisting : t.addNew}
            </Text>
            {formVisible ? (
              <TouchableOpacity onPress={() => setFormVisible(false)}>
                <Ionicons name="chevron-up" size={18} color="#E5E7EB" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={openNewForm}>
                <Ionicons name="chevron-down" size={18} color="#E5E7EB" />
              </TouchableOpacity>
            )}
          </View>

          {formVisible && (
            <View style={{ marginTop: 6 }}>
              <Text style={styles.fieldLabel}>{t.nameLabel}</Text>
              <TextInput
                value={formName}
                onChangeText={setFormName}
                style={styles.input}
                placeholder={t.nameLabel}
                placeholderTextColor="#6B7280"
              />

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.typeLabel}
              </Text>
              <View style={styles.chipRow}>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    formType === 'Construction' && styles.chipActive,
                  ]}
                  onPress={() => setFormType('Construction')}
                >
                  <Text
                    style={[
                      styles.chipText,
                      formType === 'Construction' && styles.chipTextActive,
                    ]}
                  >
                    {t.typeConstruction}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    formType === 'GeneralIndustry' && styles.chipActive,
                  ]}
                  onPress={() => setFormType('GeneralIndustry')}
                >
                  <Text
                    style={[
                      styles.chipText,
                      formType === 'GeneralIndustry' && styles.chipTextActive,
                    ]}
                  >
                    {t.typeGeneralIndustry}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.jobNumberLabel}
              </Text>
              <TextInput
                value={formJobNumber}
                onChangeText={setFormJobNumber}
                style={styles.input}
                placeholder="#12345"
                placeholderTextColor="#6B7280"
              />

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.address1Label}
              </Text>
              <TextInput
                value={formAddress1}
                onChangeText={setFormAddress1}
                style={styles.input}
                placeholder={t.address1Label}
                placeholderTextColor="#6B7280"
              />

              <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 6 }}>
                  <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                    {t.cityLabel}
                  </Text>
                  <TextInput
                    value={formCity}
                    onChangeText={setFormCity}
                    style={styles.input}
                    placeholder={t.cityLabel}
                    placeholderTextColor="#6B7280"
                  />
                </View>
                <View style={{ flex: 1, marginLeft: 6 }}>
                  <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                    {t.stateLabel}
                  </Text>
                  <TextInput
                    value={formState}
                    onChangeText={setFormState}
                    style={styles.input}
                    placeholder={t.stateLabel}
                    placeholderTextColor="#6B7280"
                  />
                </View>
              </View>

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.zipLabel}
              </Text>
              <TextInput
                value={formZip}
                onChangeText={setFormZip}
                style={styles.input}
                placeholder={t.zipLabel}
                placeholderTextColor="#6B7280"
                keyboardType="number-pad"
              />

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.contactNameLabel}
              </Text>
              <TextInput
                value={formContactName}
                onChangeText={setFormContactName}
                style={styles.input}
                placeholder={t.contactNameLabel}
                placeholderTextColor="#6B7280"
              />

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.contactPhoneLabel}
              </Text>
              <TextInput
                value={formContactPhone}
                onChangeText={(text) => setFormContactPhone(formatPhone(text))}
                style={styles.input}
                placeholder="(555) 123-4567"
                placeholderTextColor="#6B7280"
                keyboardType="phone-pad"
              />

              <Text style={[styles.fieldLabel, { marginTop: 8 }]}>
                {t.statusLabel}
              </Text>
              <View style={styles.chipRow}>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    formStatus === 'Active' && styles.chipActive,
                  ]}
                  onPress={() => setFormStatus('Active')}
                >
                  <Text
                    style={[
                      styles.chipText,
                      formStatus === 'Active' && styles.chipTextActive,
                    ]}
                  >
                    {t.statusActive}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.chip,
                    formStatus === 'Completed' && styles.chipActive,
                  ]}
                  onPress={() => setFormStatus('Completed')}
                >
                  <Text
                    style={[
                      styles.chipText,
                      formStatus === 'Completed' && styles.chipTextActive,
                    ]}
                  >
                    {t.statusCompleted}
                  </Text>
                </TouchableOpacity>
              </View>

              {formError && (
                <Text style={styles.errorText}>{formError}</Text>
              )}

              <View style={styles.formActionsRow}>
                <TouchableOpacity
                  style={styles.formCancelButton}
                  onPress={() => {
                    setFormVisible(false);
                    resetForm();
                  }}
                  disabled={formSaving}
                >
                  <Text style={styles.formCancelText}>{t.cancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.formSaveButton}
                  onPress={handleSave}
                  disabled={formSaving}
                >
                  {formSaving ? (
                    <ActivityIndicator color="#022C22" />
                  ) : (
                    <Text style={styles.formSaveText}>{t.save}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Search */}
        <TextInput
          value={searchTerm}
          onChangeText={setSearchTerm}
          style={styles.searchInput}
          placeholder={t.searchPlaceholder}
          placeholderTextColor="#6B7280"
        />

        {/* List */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {loading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color="#E5E7EB" />
            </View>
          ) : filteredUnits.length === 0 ? (
            <Text style={styles.emptyText}>{t.emptyText}</Text>
          ) : (
            filteredUnits.map((u) => {
              const addressParts = [
                u.addressLine1,
                u.city,
                u.state,
                u.zip,
              ]
                .filter(Boolean)
                .join(', ');

              return (
                <View key={u.id} style={styles.unitCard}>
                  <View style={styles.unitHeaderRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.unitNameText}>{u.name}</Text>
                      {u.jobNumber ? (
                        <Text style={styles.unitMetaText}>#{u.jobNumber}</Text>
                      ) : null}
                      {addressParts ? (
                        <Text style={styles.unitMetaText}>
                          {addressParts}
                        </Text>
                      ) : null}
                      {u.primaryContactName ? (
                        <Text style={styles.unitMetaText}>
                          {u.primaryContactName}
                          {u.primaryContactPhone
                            ? ` · ${u.primaryContactPhone}`
                            : ''}
                        </Text>
                      ) : null}
                    </View>
                    <View style={styles.statusPill}>
                      <Text style={styles.statusPillText}>
                        {u.status === 'Completed'
                          ? t.statusCompleted
                          : t.statusActive}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.unitActionsRow}>
                    <TouchableOpacity
                      style={styles.unitOpenButton}
                      onPress={() => handleOpenProject(u)}
                    >
                      <Ionicons
                        name="enter-outline"
                        size={14}
                        color="#022C22"
                        style={{ marginRight: 6 }}
                      />
                      <Text style={styles.unitOpenText}>{t.openProject}</Text>
                    </TouchableOpacity>

                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <TouchableOpacity
                        style={styles.unitEditButton}
                        onPress={() => openEditForm(u)}
                      >
                        <Ionicons
                          name="create-outline"
                          size={14}
                          color="#E5E7EB"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.unitEditText}>{t.edit}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.unitDeleteButton}
                        onPress={() => {
                          setDeleteTarget(u);
                          setDeleteError(null);
                        }}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={14}
                          color="#FCA5A5"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.unitDeleteText}>{t.delete}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>

        {/* Delete confirmation overlay */}
        {deleteTarget && (
          <View style={styles.deleteOverlay}>
            <View style={styles.deleteCard}>
              <Text style={styles.deleteTitle}>{t.deleteConfirmTitle}</Text>
              <Text style={styles.deleteBody}>{t.deleteConfirmText}</Text>
              <Text style={styles.deleteName}>{deleteTarget.name}</Text>
              {deleteError && (
                <Text style={styles.errorText}>{deleteError}</Text>
              )}

              <View style={styles.deleteActionsRow}>
                <TouchableOpacity
                  style={styles.deleteCancelButton}
                  onPress={() => setDeleteTarget(null)}
                  disabled={deleteWorking}
                >
                  <Text style={styles.deleteCancelText}>
                    {t.deleteConfirmNo}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteConfirmButton}
                  onPress={handleDelete}
                  disabled={deleteWorking}
                >
                  {deleteWorking ? (
                    <ActivityIndicator color="#FEE2E2" />
                  ) : (
                    <Text style={styles.deleteConfirmText}>
                      {t.deleteConfirmYes}
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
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
    paddingTop: Platform.OS === 'ios' ? 10 : 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  headerBlock: {
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  formCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  formHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  fieldLabel: {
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
  row: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 6,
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
    fontSize: 11,
    fontWeight: '600',
    color: '#022C22',
  },
  errorText: {
    fontSize: 11,
    color: '#FCA5A5',
    marginTop: 6,
  },
  formActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  formCancelButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  formCancelText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  formSaveButton: {
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  formSaveText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  searchInput: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F9FAFB',
    backgroundColor: '#020617',
    marginBottom: 10,
  },
  loadingRow: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 10,
  },
  unitCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
  },
  unitHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  unitNameText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  unitMetaText: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  statusPill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  statusPillText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  unitActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  unitOpenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  unitOpenText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  unitEditButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  unitEditText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  unitDeleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7F1D1D',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  unitDeleteText: {
    fontSize: 11,
    color: '#FCA5A5',
  },
  deleteOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(15,23,42,0.9)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  deleteCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  deleteTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  deleteBody: {
    fontSize: 12,
    color: '#D1D5DB',
  },
  deleteName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F97373',
    marginTop: 6,
  },
  deleteActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
  deleteCancelButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  deleteCancelText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  deleteConfirmButton: {
    borderRadius: 999,
    backgroundColor: '#7F1D1D',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  deleteConfirmText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FEE2E2',
  },
});

export default UnitsScreen;
