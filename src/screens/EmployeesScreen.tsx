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
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  getDoc,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';

type StatusType = 'Active' | 'Inactive' | 'Injured';
type InviteMode = 'email' | 'sms' | 'both';

interface Employee {
  id: string;
  name: string;
  employeeNumber?: string;
  role?: string;
  email?: string;
  phone?: string;
  status: StatusType;
  inviteMode: InviteMode;
}

interface Unit {
  id: string;
  name: string;
  jobNumber?: string;
}

const STRINGS = {
  en: {
    backToDashboard: 'Back to dashboard',
    title: 'Personnel',
    subtitle:
      'Central roster for your company. Assign people to projects and control how they receive safety training invites.',
    addEmployee: 'Add employee',
    editEmployee: 'Edit employee',
    credentials: 'Credentials',
    noEmployees: 'No employees added yet.',
    name: 'Name',
    employeeNumber: 'Employee #',
    role: 'Role / trade',
    email: 'Email',
    phone: 'Phone',
    status: 'Status',
    statusActive: 'Active',
    statusInactive: 'Inactive',
    statusInjured: 'Injured',
    inviteMode: 'Invite method',
    inviteEmail: 'Email',
    inviteSms: 'Text',
    inviteBoth: 'Email + Text',
    projectsLabel: 'Assigned projects / departments',
    projectsSubtitle:
      'These projects will see this employee on their roster and can invite them to sign trainings.',
    searchProjects: 'Search by job name or number',
    saveEmployee: 'Save employee',
    cancel: 'Cancel',
    addEmployeeHeader: 'Add employee',
    editEmployeeHeader: 'Edit employee',
    saving: 'Saving…',
    loadingEmployees: 'Loading employees…',
    loadingProjects: 'Loading projects…',
    errorTitle: 'Error',
    errorMissingName: 'Name is required.',
    errorSaving: 'There was a problem saving this employee. Please try again.',
    importEmployees: 'Import from file (web)',
    importError:
      'There was a problem importing employees. Make sure your CSV has at least a name column.',
    importDone: 'Import complete.',
  },
  es: {
    backToDashboard: 'Volver al panel',
    title: 'Personal',
    subtitle:
      'Lista central de tu empresa. Asigna personas a proyectos y controla cómo reciben invitaciones de seguridad.',
    addEmployee: 'Agregar empleado',
    editEmployee: 'Editar empleado',
    credentials: 'Credenciales',
    noEmployees: 'Aún no hay empleados.',
    name: 'Nombre',
    employeeNumber: 'Empleado #',
    role: 'Puesto / oficio',
    email: 'Correo electrónico',
    phone: 'Teléfono',
    status: 'Estado',
    statusActive: 'Activo',
    statusInactive: 'Inactivo',
    statusInjured: 'Lesionado',
    inviteMode: 'Método de invitación',
    inviteEmail: 'Correo',
    inviteSms: 'Texto',
    inviteBoth: 'Correo + Texto',
    projectsLabel: 'Proyectos / departamentos asignados',
    projectsSubtitle:
      'Estos proyectos verán a este empleado en su lista y podrán invitarlo a firmar capacitaciones.',
    searchProjects: 'Buscar por nombre o número de obra',
    saveEmployee: 'Guardar empleado',
    cancel: 'Cancelar',
    addEmployeeHeader: 'Agregar empleado',
    editEmployeeHeader: 'Editar empleado',
    saving: 'Guardando…',
    loadingEmployees: 'Cargando empleados…',
    loadingProjects: 'Cargando proyectos…',
    errorTitle: 'Error',
    errorMissingName: 'El nombre es obligatorio.',
    errorSaving:
      'Hubo un problema al guardar este empleado. Inténtalo de nuevo.',
    importEmployees: 'Importar desde archivo (web)',
    importError:
      'Hubo un problema al importar empleados. Asegúrate de que tu CSV tenga al menos una columna de nombre.',
    importDone: 'Importación completa.',
  },
} as const;

const EmployeesScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  const [units, setUnits] = useState<Unit[]>([]);
  const [loadingUnits, setLoadingUnits] = useState(false);
  const [projectSearch, setProjectSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(
    null,
  );

  const [importing, setImporting] = useState(false);

  const [name, setName] = useState('');
  const [employeeNumber, setEmployeeNumber] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<StatusType>('Active');
  const [inviteMode, setInviteMode] = useState<InviteMode>('email');
  const [selectedUnitIds, setSelectedUnitIds] = useState<string[]>([]);

  const resetForm = () => {
    setName('');
    setEmployeeNumber('');
    setRole('');
    setEmail('');
    setPhone('');
    setStatus('Active');
    setInviteMode('email');
    setSelectedUnitIds([]);
    setProjectSearch('');
    setEditingEmployeeId(null);
  };

  const openCreateModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const openEditModal = (emp: Employee, assignedIds: string[]) => {
    setEditingEmployeeId(emp.id);
    setName(emp.name || '');
    setEmployeeNumber(emp.employeeNumber || '');
    setRole(emp.role || '');
    setEmail(emp.email || '');
    setPhone(emp.phone || '');
    setStatus(emp.status || 'Active');
    setInviteMode(emp.inviteMode || 'email');
    setSelectedUnitIds(assignedIds);
    setProjectSearch('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const loadEmployees = async () => {
    setLoadingEmployees(true);
    try {
      const ref = collection(db, 'employees');
      const qRef = query(ref, orderBy('name', 'asc'));
      const snap = await getDocs(qRef);
      const list: Employee[] = snap.docs.map((d) => {
        const data: any = d.data();
        return {
          id: d.id,
          name: data.name ?? 'Unnamed',
          employeeNumber: data.employeeNumber ?? undefined,
          role: data.role ?? undefined,
          email: data.email ?? undefined,
          phone: data.phone ?? undefined,
          status: (data.status as StatusType) ?? 'Active',
          inviteMode: (data.inviteMode as InviteMode) ?? 'email',
        };
      });
      setEmployees(list);
    } catch (err) {
      console.error('Error loading employees', err);
    } finally {
      setLoadingEmployees(false);
    }
  };

  const loadUnits = async () => {
    setLoadingUnits(true);
    try {
      const ref = collection(db, 'units');
      const snap = await getDocs(ref);
      const list: Unit[] = snap.docs.map((d) => {
        const data: any = d.data();
        return {
          id: d.id,
          name: data.name ?? 'Untitled project',
          jobNumber: data.jobNumber ?? undefined,
        };
      });
      setUnits(list);
    } catch (err) {
      console.error('Error loading units', err);
    } finally {
      setLoadingUnits(false);
    }
  };

  useEffect(() => {
    loadEmployees();
    loadUnits();
  }, []);

  const filteredUnits = units.filter((u) => {
    if (!projectSearch.trim()) return true;
    const needle = projectSearch.toLowerCase();
    return (
      u.name.toLowerCase().includes(needle) ||
      (u.jobNumber || '').toLowerCase().includes(needle)
    );
  });

  const toggleUnit = (unitId: string) => {
    setSelectedUnitIds((prev) =>
      prev.includes(unitId)
        ? prev.filter((id) => id !== unitId)
        : [...prev, unitId],
    );
  };

  const handleBackToDashboard = () => {
    navigation.navigate('Home');
  };

  const handleSaveEmployee = async () => {
    if (!name.trim()) {
      if (Platform.OS === 'web') {
        window.alert(t.errorMissingName);
      } else {
        Alert.alert(t.errorTitle, t.errorMissingName);
      }
      return;
    }

    setSaving(true);
    try {
      const nowIso = new Date().toISOString();

      if (editingEmployeeId) {
        const ref = doc(db, 'employees', editingEmployeeId);
        await updateDoc(ref, {
          name: name.trim(),
          employeeNumber: employeeNumber.trim() || null,
          role: role.trim() || null,
          email: email.trim() || null,
          phone: phone.trim() || null,
          status,
          inviteMode,
          assignedUnitIds: selectedUnitIds,
          updatedAt: nowIso,
        });
      } else {
        const ref = collection(db, 'employees');
        await addDoc(ref, {
          name: name.trim(),
          employeeNumber: employeeNumber.trim() || null,
          role: role.trim() || null,
          email: email.trim() || null,
          phone: phone.trim() || null,
          status,
          inviteMode,
          assignedUnitIds: selectedUnitIds,
          createdAt: nowIso,
        });
      }

      setModalOpen(false);
      setEditingEmployeeId(null);
      await loadEmployees();
    } catch (err) {
      console.error('Error saving employee', err);
      if (Platform.OS === 'web') {
        window.alert(t.errorSaving);
      } else {
        Alert.alert(t.errorTitle, t.errorSaving);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEditPress = async (emp: Employee) => {
    try {
      let assignedIds: string[] = [];
      const ref = doc(db, 'employees', emp.id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data: any = snap.data();
        if (Array.isArray(data.assignedUnitIds)) {
          assignedIds = data.assignedUnitIds;
        }
      }
      openEditModal(emp, assignedIds);
    } catch (err) {
      console.error('Error preparing employee for edit', err);
      openEditModal(emp, []);
    }
  };

  const handleCredentialsPress = (emp: Employee) => {
    navigation.navigate('EmployeeDetail', {
      employeeId: emp.id,
      name: emp.name,
    });
  };

  const parseCsvText = (text: string): Record<string, string>[] => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    if (lines.length < 2) return [];
    const headers = lines[0]
      .split(',')
      .map((h) => h.trim().toLowerCase());
    const rows: Record<string, string>[] = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(',');
      const row: Record<string, string> = {};
      headers.forEach((h, idx) => {
        row[h] = (parts[idx] || '').trim();
      });
      rows.push(row);
    }
    return rows;
  };

  const pickField = (row: Record<string, string>, keys: string[]): string => {
    for (const k of keys) {
      const val = row[k.toLowerCase()];
      if (val && val.trim().length > 0) return val.trim();
    }
    return '';
  };

  const handleImportFromFile = () => {
    if (Platform.OS !== 'web') {
      return;
    }
    try {
      setImporting(true);

      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.csv,text/csv';

      input.onchange = async () => {
        try {
          const file = input.files && input.files[0];
          if (!file) {
            setImporting(false);
            return;
          }

          const reader = new FileReader();
          reader.onload = async () => {
            try {
              const text = String(reader.result || '');
              const parsed = parseCsvText(text);

              if (!parsed.length) {
                if (Platform.OS === 'web') {
                  window.alert(t.importError);
                } else {
                  Alert.alert(t.errorTitle, t.importError);
                }
                setImporting(false);
                return;
              }

              const ref = collection(db, 'employees');

              for (const row of parsed) {
                const nameVal = pickField(row, [
                  'name',
                  'employee name',
                  'full name',
                  'fullname',
                ]);
                if (!nameVal) continue;

                const employeeNumberVal = pickField(row, [
                  'employee number',
                  'employee #',
                  'empnumber',
                  'emp_no',
                ]);
                const roleVal = pickField(row, [
                  'role',
                  'position',
                  'title',
                  'trade',
                ]);
                const emailVal = pickField(row, [
                  'email',
                  'email address',
                  'e-mail',
                ]);
                const phoneVal = pickField(row, [
                  'phone',
                  'phone number',
                  'mobile',
                  'cell',
                ]);

                await addDoc(ref, {
                  name: nameVal,
                  employeeNumber: employeeNumberVal || null,
                  role: roleVal || null,
                  email: emailVal || null,
                  phone: phoneVal || null,
                  status: 'Active',
                  inviteMode: 'email',
                  assignedUnitIds: [],
                  createdAt: new Date().toISOString(),
                });
              }

              await loadEmployees();

              if (Platform.OS === 'web') {
                window.alert(t.importDone);
              } else {
                Alert.alert('SafetyFlow', t.importDone);
              }
            } catch (err) {
              console.error('Import error:', err);
              if (Platform.OS === 'web') {
                window.alert(t.importError);
              } else {
                Alert.alert(t.errorTitle, t.importError);
              }
            } finally {
              setImporting(false);
            }
          };

          reader.readAsText(file);
        } catch (err) {
          console.error('Import file error:', err);
          if (Platform.OS === 'web') {
            window.alert(t.importError);
          } else {
            Alert.alert(t.errorTitle, t.importError);
          }
          setImporting(false);
        }
      };

      input.click();
    } catch (err) {
      console.error('Import setup error:', err);
      if (Platform.OS === 'web') {
        window.alert(t.importError);
      } else {
        Alert.alert(t.errorTitle, t.importError);
      }
      setImporting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackToDashboard}
          >
            <Ionicons name="chevron-back" size={18} color="#E5E7EB" />
            <Text style={styles.backText}>{t.backToDashboard}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>{t.title}</Text>
            <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.addButton} onPress={openCreateModal}>
              <Ionicons
                name="person-add-outline"
                size={18}
                color="#022C22"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.addButtonText}>{t.addEmployee}</Text>
            </TouchableOpacity>
            {Platform.OS === 'web' && (
              <TouchableOpacity
                style={[
                  styles.importButton,
                  importing && { opacity: 0.7 },
                ]}
                onPress={handleImportFromFile}
                disabled={importing}
              >
                {importing ? (
                  <ActivityIndicator size="small" color="#E5E7EB" />
                ) : (
                  <>
                    <Ionicons
                      name="document-text-outline"
                      size={14}
                      color="#E5E7EB"
                      style={{ marginRight: 4 }}
                    />
                    <Text style={styles.importButtonText}>
                      {t.importEmployees}
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.listCard}>
          {loadingEmployees ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color="#E5E7EB" />
              <Text style={styles.loadingText}>{t.loadingEmployees}</Text>
            </View>
          ) : employees.length === 0 ? (
            <Text style={styles.emptyText}>{t.noEmployees}</Text>
          ) : (
            <ScrollView
              style={{ maxHeight: 400 }}
              contentContainerStyle={{ paddingBottom: 8 }}
              showsVerticalScrollIndicator={false}
            >
              {employees.map((emp) => (
                <View key={emp.id} style={styles.employeeRow}>
                  <View style={{ flex: 4 }}>
                    <Text style={styles.employeeName}>{emp.name}</Text>
                    {emp.employeeNumber ? (
                      <Text style={styles.employeeMeta}>
                        {t.employeeNumber}: {emp.employeeNumber}
                      </Text>
                    ) : null}
                    {emp.role ? (
                      <Text style={styles.employeeMeta}>{emp.role}</Text>
                    ) : null}
                    <Text style={styles.employeeStatus}>
                      {emp.status === 'Active'
                        ? t.statusActive
                        : emp.status === 'Inactive'
                        ? t.statusInactive
                        : t.statusInjured}
                      {'  ·  '}
                      {emp.inviteMode === 'both'
                        ? t.inviteBoth
                        : emp.inviteMode === 'sms'
                        ? t.inviteSms
                        : t.inviteEmail}
                    </Text>
                  </View>
                  <View style={styles.actionContainer}>
                    {emp.phone ? (
                      <Text style={styles.employeeMeta}>{emp.phone}</Text>
                    ) : null}
                    {emp.email ? (
                      <Text style={styles.employeeMeta}>{emp.email}</Text>
                    ) : null}
                    <View style={styles.actionPillsRow}>
                      <TouchableOpacity
                        style={styles.editPill}
                        onPress={() => handleEditPress(emp)}
                      >
                        <Ionicons
                          name="pencil-outline"
                          size={14}
                          color="#E5E7EB"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.editPillText}>
                          {t.editEmployee}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.credPill}
                        onPress={() => handleCredentialsPress(emp)}
                      >
                        <Ionicons
                          name="id-card-outline"
                          size={14}
                          color="#22C55E"
                          style={{ marginRight: 4 }}
                        />
                        <Text style={styles.credPillText}>
                          {t.credentials}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {modalOpen && (
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalHeaderTitle}>
                  {editingEmployeeId
                    ? t.editEmployeeHeader
                    : t.addEmployeeHeader}
                </Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={20} color="#E5E7EB" />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.modalScroll}
                contentContainerStyle={{ paddingBottom: 12 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.fieldRow}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.fieldLabel}>{t.name}</Text>
                    <TextInput
                      style={styles.input}
                      value={name}
                      onChangeText={setName}
                      placeholder={t.name}
                      placeholderTextColor="#4B5563"
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.fieldLabel}>{t.employeeNumber}</Text>
                    <TextInput
                      style={styles.input}
                      value={employeeNumber}
                      onChangeText={setEmployeeNumber}
                      placeholder={t.employeeNumber}
                      placeholderTextColor="#4B5563"
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>{t.role}</Text>
                  <TextInput
                    style={styles.input}
                    value={role}
                    onChangeText={setRole}
                    placeholder={t.role}
                    placeholderTextColor="#4B5563"
                  />
                </View>

                <View style={styles.fieldRow}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.fieldLabel}>{t.email}</Text>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      placeholder="name@company.com"
                      placeholderTextColor="#4B5563"
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.fieldLabel}>{t.phone}</Text>
                    <TextInput
                      style={styles.input}
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      placeholder="(555) 555-5555"
                      placeholderTextColor="#4B5563"
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>{t.status}</Text>
                  <View style={styles.chipRow}>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        status === 'Active' && styles.chipActive,
                      ]}
                      onPress={() => setStatus('Active')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          status === 'Active' && styles.chipTextActive,
                        ]}
                      >
                        {t.statusActive}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        status === 'Inactive' && styles.chipActive,
                      ]}
                      onPress={() => setStatus('Inactive')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          status === 'Inactive' && styles.chipTextActive,
                        ]}
                      >
                        {t.statusInactive}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        status === 'Injured' && styles.chipActive,
                      ]}
                      onPress={() => setStatus('Injured')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          status === 'Injured' && styles.chipTextActive,
                        ]}
                      >
                        {t.statusInjured}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>{t.inviteMode}</Text>
                  <View style={styles.chipRow}>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        inviteMode === 'email' && styles.chipActive,
                      ]}
                      onPress={() => setInviteMode('email')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          inviteMode === 'email' && styles.chipTextActive,
                        ]}
                      >
                        {t.inviteEmail}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        inviteMode === 'sms' && styles.chipActive,
                      ]}
                      onPress={() => setInviteMode('sms')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          inviteMode === 'sms' && styles.chipTextActive,
                        ]}
                      >
                        {t.inviteSms}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        inviteMode === 'both' && styles.chipActive,
                      ]}
                      onPress={() => setInviteMode('both')}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          inviteMode === 'both' && styles.chipTextActive,
                        ]}
                      >
                        {t.inviteBoth}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.fieldLabel}>{t.projectsLabel}</Text>
                  <Text style={styles.fieldHelp}>{t.projectsSubtitle}</Text>

                  <TextInput
                    style={[styles.input, { marginTop: 6 }]}
                    value={projectSearch}
                    onChangeText={setProjectSearch}
                    placeholder={t.searchProjects}
                    placeholderTextColor="#4B5563"
                  />

                  {loadingUnits ? (
                    <View style={styles.loadingRow}>
                      <ActivityIndicator color="#E5E7EB" />
                      <Text style={styles.loadingText}>
                        {t.loadingProjects}
                      </Text>
                    </View>
                  ) : (
                    <View style={{ marginTop: 8, maxHeight: 180 }}>
                      <ScrollView
                        nestedScrollEnabled
                        contentContainerStyle={{ paddingBottom: 6 }}
                        showsVerticalScrollIndicator={false}
                      >
                        {filteredUnits.map((u) => {
                          const selected = selectedUnitIds.includes(u.id);
                          return (
                            <TouchableOpacity
                              key={u.id}
                              style={[
                                styles.unitRow,
                                selected && styles.unitRowSelected,
                              ]}
                              onPress={() => toggleUnit(u.id)}
                            >
                              <View style={{ flex: 1 }}>
                                <Text style={styles.unitName}>{u.name}</Text>
                                {u.jobNumber ? (
                                  <Text style={styles.unitMeta}>
                                    #{u.jobNumber}
                                  </Text>
                                ) : null}
                              </View>
                              <Ionicons
                                name={
                                  selected
                                    ? 'checkmark-circle'
                                    : 'ellipse-outline'
                                }
                                size={18}
                                color={selected ? '#22C55E' : '#4B5563'}
                              />
                            </TouchableOpacity>
                          );
                        })}
                      </ScrollView>
                    </View>
                  )}
                </View>
              </ScrollView>

              <View style={styles.modalActionsRow}>
                <TouchableOpacity
                  style={styles.modalSecondaryButton}
                  onPress={closeModal}
                  disabled={saving}
                >
                  <Text style={styles.modalSecondaryText}>{t.cancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.modalPrimaryButton,
                    saving && { opacity: 0.7 },
                  ]}
                  onPress={handleSaveEmployee}
                  disabled={saving}
                >
                  {saving && (
                    <ActivityIndicator
                      color="#022C22"
                      size="small"
                      style={{ marginRight: 6 }}
                    />
                  )}
                  <Text style={styles.modalPrimaryText}>
                    {saving ? t.saving : t.saveEmployee}
                  </Text>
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
    gap: 4,
  },
  backText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  headerCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  headerActions: {
    alignItems: 'flex-end',
    gap: 6,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  importButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  importButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  listCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 10,
    flex: 1,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  emptyText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  employeeRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#0B1120',
  },
  employeeName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  employeeMeta: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  employeeStatus: {
    fontSize: 11,
    color: '#A5B4FC',
    marginTop: 2,
  },
  actionContainer: {
    flex: 3,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 24,
  },
  actionPillsRow: {
    flexDirection: 'row',
    marginTop: 6,
    gap: 6,
    alignSelf: 'flex-end',
  },
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  editPillText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  credPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    backgroundColor: '#022C22',
  },
  credPillText: {
    fontSize: 11,
    color: '#A7F3D0',
  },
  modalOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(15,23,42,0.9)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  modalCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    maxHeight: '90%',
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  modalHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  modalScroll: {
    flexGrow: 0,
    marginTop: 4,
  },
  fieldRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  fieldBlock: {
    marginTop: 8,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 2,
  },
  fieldHelp: {
    fontSize: 10,
    color: '#9CA3AF',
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  chipActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  chipText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  chipTextActive: {
    color: '#022C22',
    fontWeight: '600',
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#111827',
    marginBottom: 4,
  },
  unitRowSelected: {
    borderColor: '#22C55E',
    backgroundColor: '#022C22',
  },
  unitName: {
    fontSize: 12,
    color: '#F9FAFB',
  },
  unitMeta: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 1,
  },
  modalActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 8,
  },
  modalSecondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  modalSecondaryText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  modalPrimaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  modalPrimaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default EmployeesScreen;
