import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppPreferences } from '../context/AppPreferencesContext';

type BillingCycle = 'monthly' | 'annual';
type PlanTier = 'simple' | 'pro';

const STRINGS = {
  en: {
    backToLogin: '← Back to login',
    brand: 'SafetyFlow',
    title: 'Create your SafetyFlow account',
    subtitle:
      'One place for weekly trainings, documentation, and jobsite safety records.',
    accountDetails: 'Account details',
    companyLabel: 'Company / employer',
    companyPlaceholder: 'e.g. Collier Construction Group',
    yourNameLabel: 'Your name',
    yourNamePlaceholder: 'e.g. Michael Collier',
    emailLabel: 'Work email',
    emailPlaceholder: 'you@company.com',
    phoneLabel: 'Phone (optional)',
    phonePlaceholder: '(555) 123-4567',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Create a password',
    confirmPasswordLabel: 'Confirm',
    confirmPasswordPlaceholder: 'Re-type password',
    pinLabel: '4-digit PIN',
    pinPlaceholder: 'e.g. 1234',
    confirmPinLabel: 'Confirm PIN',
    confirmPinPlaceholder: 'Re-type PIN',
    projectsLabel: 'Rough number of active projects (optional)',
    projectsPlaceholder: 'e.g. 5',
    planBilling: 'Plan & billing',
    monthly: 'Monthly',
    annual: 'Annual (save)',
    simpleName: 'Simple Start',
    simpleUsers: 'Up to 50 users',
    simpleDesc:
      'Core safety trainings, project-level documentation, and exportable records.',
    proName: 'Pro',
    proUsers: 'Up to 100 users',
    proDesc:
      'Everything in Simple Start plus advanced reporting and multi-unit coverage.',
    selectedPlan: 'Selected plan',
    trialHeader: 'First 30 days just $9.99.',
    paymentTitle: 'Payment details (placeholder)',
    paymentText:
      'In the live release, this panel will collect credit card, Apple Pay, and PayPal details securely using a processor like Stripe. For this build, we are focusing on product flow, not billing.',
    createButton: 'Create account & start 30-day trial',
    missingInfoTitle: 'Missing info',
    missingInfoBody:
      'Company name, your name, and email are required.',
    weakPasswordTitle: 'Weak password',
    weakPasswordBody: 'Password must be at least 6 characters.',
    mismatchPasswordTitle: 'Mismatch',
    mismatchPasswordBody: 'Passwords do not match.',
    pinInvalidTitle: 'PIN issue',
    pinInvalidBody:
      'PIN must be exactly 4 digits and match in both fields.',
    signupPlaceholderTitle: 'Signup placeholder',
    signupPlaceholderBody:
      'For this build, signup/checkout is a visual step only. In the live launch, this will create the account and process payment.',
  },
  es: {
    backToLogin: '← Volver a iniciar sesión',
    brand: 'SafetyFlow',
    title: 'Crea tu cuenta SafetyFlow',
    subtitle:
      'Un solo lugar para tus charlas semanales, documentación y registros de seguridad.',
    accountDetails: 'Detalles de la cuenta',
    companyLabel: 'Empresa / empleador',
    companyPlaceholder: 'ej. Collier Construction Group',
    yourNameLabel: 'Tu nombre',
    yourNamePlaceholder: 'ej. Michael Collier',
    emailLabel: 'Correo laboral',
    emailPlaceholder: 'tu@empresa.com',
    phoneLabel: 'Teléfono (opcional)',
    phonePlaceholder: '(555) 123-4567',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Crea una contraseña',
    confirmPasswordLabel: 'Confirmar',
    confirmPasswordPlaceholder: 'Repite la contraseña',
    pinLabel: 'PIN de 4 dígitos',
    pinPlaceholder: 'ej. 1234',
    confirmPinLabel: 'Confirmar PIN',
    confirmPinPlaceholder: 'Repite el PIN',
    projectsLabel:
      'Número aproximado de obras activas (opcional)',
    projectsPlaceholder: 'ej. 5',
    planBilling: 'Plan y facturación',
    monthly: 'Mensual',
    annual: 'Anual (ahorro)',
    simpleName: 'Inicio Simple',
    simpleUsers: 'Hasta 50 usuarios',
    simpleDesc:
      'Charlas básicas de seguridad, documentación por proyecto y registros exportables.',
    proName: 'Profesional',
    proUsers: 'Hasta 100 usuarios',
    proDesc:
      'Todo lo de Inicio Simple más reportes avanzados y cobertura multi-sitio.',
    selectedPlan: 'Plan seleccionado',
    trialHeader: 'Primeros 30 días solo $9.99.',
    paymentTitle: 'Datos de pago (vista previa)',
    paymentText:
      'En la versión en vivo, este panel recopilará tarjeta, Apple Pay y PayPal de forma segura usando un procesador como Stripe. En esta fase solo definimos el flujo del producto.',
    createButton: 'Crear cuenta y comenzar prueba de 30 días',
    missingInfoTitle: 'Faltan datos',
    missingInfoBody:
      'El nombre de la empresa, tu nombre y el correo son obligatorios.',
    weakPasswordTitle: 'Contraseña débil',
    weakPasswordBody:
      'La contraseña debe tener al menos 6 caracteres.',
    mismatchPasswordTitle: 'No coinciden',
    mismatchPasswordBody:
      'Las contraseñas no coinciden.',
    pinInvalidTitle: 'Problema con el PIN',
    pinInvalidBody:
      'El PIN debe tener exactamente 4 dígitos y coincidir en ambos campos.',
    signupPlaceholderTitle: 'Vista previa',
    signupPlaceholderBody:
      'Por ahora, el registro es solo visual. En el lanzamiento en vivo aquí se creará la cuenta y se procesará el pago.',
  },
} as const;

const SignupScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { language } = useAppPreferences();
  const t = STRINGS[language];

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [numProjects, setNumProjects] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [planTier, setPlanTier] = useState<PlanTier>('simple');

  const handleBackToLogin = () => {
    navigation.goBack();
  };

  const afterPriceDescription = () => {
    if (planTier === 'simple') {
      if (billingCycle === 'monthly') {
        return language === 'en'
          ? 'After the 30-day trial: standard rate $39 / month (Simple Start, up to 50 users).'
          : 'Después de los 30 días de prueba: tarifa estándar de $39 / mes (Inicio Simple, hasta 50 usuarios).';
      }
      return language === 'en'
        ? 'After the 30-day trial: standard rate $399 / year (Simple Start, up to 50 users).'
        : 'Después de los 30 días de prueba: tarifa estándar de $399 / año (Inicio Simple, hasta 50 usuarios).';
    } else {
      if (billingCycle === 'monthly') {
        return language === 'en'
          ? 'After the 30-day trial: standard rate $59 / month (Pro, up to 100 users).'
          : 'Después de los 30 días de prueba: tarifa estándar de $59 / mes (Profesional, hasta 100 usuarios).';
      }
      return language === 'en'
        ? 'After the 30-day trial: standard rate $599 / year (Pro, up to 100 users).'
        : 'Después de los 30 días de prueba: tarifa estándar de $599 / año (Profesional, hasta 100 usuarios).';
    }
  };

  const handleCreateAccount = () => {
    if (!companyName.trim() || !contactName.trim() || !email.trim()) {
      Alert.alert(t.missingInfoTitle, t.missingInfoBody);
      return;
    }
    if (!password || password.length < 6) {
      Alert.alert(t.weakPasswordTitle, t.weakPasswordBody);
      return;
    }
    if (password !== confirmPass) {
      Alert.alert(t.mismatchPasswordTitle, t.mismatchPasswordBody);
      return;
    }
    const pinRegex = /^[0-9]{4}$/;
    if (!pinRegex.test(pin) || pin !== confirmPin) {
      Alert.alert(t.pinInvalidTitle, t.pinInvalidBody);
      return;
    }

    Alert.alert(t.signupPlaceholderTitle, t.signupPlaceholderBody, [
      {
        text: 'OK',
        onPress: () => navigation.navigate('Login'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={handleBackToLogin}>
              <Text style={styles.backLink}>{t.backToLogin}</Text>
            </TouchableOpacity>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={styles.brand}>{t.brand}</Text>
            </View>
            <View style={{ width: 80 }} />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{t.title}</Text>
              <Text style={styles.cardSubtitle}>{t.subtitle}</Text>

              <View style={styles.columnsRow}>
                <View style={styles.column}>
                  <Text style={styles.sectionTitle}>{t.accountDetails}</Text>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>{t.companyLabel}</Text>
                    <TextInput
                      value={companyName}
                      onChangeText={setCompanyName}
                      placeholder={t.companyPlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>{t.yourNameLabel}</Text>
                    <TextInput
                      value={contactName}
                      onChangeText={setContactName}
                      placeholder={t.yourNamePlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>{t.emailLabel}</Text>
                    <TextInput
                      value={email}
                      onChangeText={setEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      placeholder={t.emailPlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>{t.phoneLabel}</Text>
                    <TextInput
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      placeholder={t.phonePlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.fieldBlockRow}>
                    <View style={{ flex: 1, marginRight: 6 }}>
                      <Text style={styles.label}>{t.passwordLabel}</Text>
                      <TextInput
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        placeholder={t.passwordPlaceholder}
                        placeholderTextColor="#6B7280"
                        style={styles.input}
                      />
                    </View>
                    <View style={{ flex: 1, marginLeft: 6 }}>
                      <Text style={styles.label}>
                        {t.confirmPasswordLabel}
                      </Text>
                      <TextInput
                        value={confirmPass}
                        onChangeText={setConfirmPass}
                        secureTextEntry
                        placeholder={t.confirmPasswordPlaceholder}
                        placeholderTextColor="#6B7280"
                        style={styles.input}
                      />
                    </View>
                  </View>

                  <View style={styles.fieldBlockRow}>
                    <View style={{ flex: 1, marginRight: 6 }}>
                      <Text style={styles.label}>{t.pinLabel}</Text>
                      <TextInput
                        value={pin}
                        onChangeText={setPin}
                        keyboardType="number-pad"
                        maxLength={4}
                        secureTextEntry
                        placeholder={t.pinPlaceholder}
                        placeholderTextColor="#6B7280"
                        style={styles.input}
                      />
                    </View>
                    <View style={{ flex: 1, marginLeft: 6 }}>
                      <Text style={styles.label}>{t.confirmPinLabel}</Text>
                      <TextInput
                        value={confirmPin}
                        onChangeText={setConfirmPin}
                        keyboardType="number-pad"
                        maxLength={4}
                        secureTextEntry
                        placeholder={t.confirmPinPlaceholder}
                        placeholderTextColor="#6B7280"
                        style={styles.input}
                      />
                    </View>
                  </View>

                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>{t.projectsLabel}</Text>
                    <TextInput
                      value={numProjects}
                      onChangeText={setNumProjects}
                      keyboardType="numeric"
                      placeholder={t.projectsPlaceholder}
                      placeholderTextColor="#6B7280"
                      style={styles.input}
                    />
                  </View>
                </View>

                <View style={styles.column}>
                  <Text style={styles.sectionTitle}>{t.planBilling}</Text>

                  <View style={styles.toggleRow}>
                    <TouchableOpacity
                      style={[
                        styles.toggleChip,
                        billingCycle === 'monthly' && styles.toggleChipActive,
                      ]}
                      onPress={() => setBillingCycle('monthly')}
                    >
                      <Text
                        style={[
                          styles.toggleChipText,
                          billingCycle === 'monthly' &&
                            styles.toggleChipTextActive,
                        ]}
                      >
                        {t.monthly}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.toggleChip,
                        billingCycle === 'annual' && styles.toggleChipActive,
                      ]}
                      onPress={() => setBillingCycle('annual')}
                    >
                      <Text
                        style={[
                          styles.toggleChipText,
                          billingCycle === 'annual' &&
                            styles.toggleChipTextActive,
                        ]}
                      >
                        {t.annual}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.planRow}>
                    <TouchableOpacity
                      style={[
                        styles.planCard,
                        planTier === 'simple' && styles.planCardActive,
                      ]}
                      onPress={() => setPlanTier('simple')}
                    >
                      <Text style={styles.planName}>{t.simpleName}</Text>
                      <Text style={styles.planPrice}>{t.simpleUsers}</Text>
                      <Text style={styles.planDesc}>{t.simpleDesc}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.planCard,
                        planTier === 'pro' && styles.planCardActive,
                      ]}
                      onPress={() => setPlanTier('pro')}
                    >
                      <Text style={styles.planName}>{t.proName}</Text>
                      <Text style={styles.planPrice}>{t.proUsers}</Text>
                      <Text style={styles.planDesc}>{t.proDesc}</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.summaryBox}>
                    <Text style={styles.summaryLabel}>
                      {t.selectedPlan}
                    </Text>
                    <Text style={styles.summaryPrice}>{t.trialHeader}</Text>
                    <Text style={styles.summaryTrial}>
                      {afterPriceDescription()}
                    </Text>
                  </View>

                  <View style={styles.paymentPlaceholder}>
                    <Text style={styles.paymentTitle}>
                      {t.paymentTitle}
                    </Text>
                    <Text style={styles.paymentText}>{t.paymentText}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleCreateAccount}
              >
                <Text style={styles.primaryButtonText}>
                  {t.createButton}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#020617' },
  flex: { flex: 1 },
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
    marginBottom: 12,
  },
  backLink: { fontSize: 12, color: '#0EA5E9' },
  brand: { fontSize: 20, fontWeight: '800', color: '#F9FAFB' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 20 },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: '800', color: '#F9FAFB' },
  cardSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
    marginBottom: 12,
  },
  columnsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 16,
  },
  column: { flex: 1, minWidth: 260 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E5E7EB',
    marginBottom: 8,
  },
  fieldBlock: { marginTop: 6, marginBottom: 4 },
  fieldBlockRow: {
    marginTop: 6,
    marginBottom: 4,
    flexDirection: 'row',
  },
  label: { fontSize: 12, color: '#E5E7EB', marginBottom: 4 },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  toggleChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#020617',
  },
  toggleChipActive: { backgroundColor: '#22C55E', borderColor: '#22C55E' },
  toggleChipText: { fontSize: 11, color: '#9CA3AF' },
  toggleChipTextActive: { color: '#022C22', fontWeight: '600' },
  planRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  planCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 10,
  },
  planCardActive: { borderColor: '#22C55E', backgroundColor: '#022C22' },
  planName: { fontSize: 13, fontWeight: '700', color: '#F9FAFB' },
  planPrice: { fontSize: 12, color: '#A5B4FC', marginTop: 2 },
  planDesc: { fontSize: 11, color: '#9CA3AF', marginTop: 4 },
  summaryBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 10,
    marginBottom: 8,
  },
  summaryLabel: { fontSize: 11, color: '#9CA3AF' },
  summaryPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
    marginTop: 2,
  },
  summaryTrial: { fontSize: 11, color: '#A5B4FC', marginTop: 4 },
  paymentPlaceholder: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 10,
    marginTop: 4,
  },
  paymentTitle: { fontSize: 12, fontWeight: '700', color: '#E5E7EB' },
  paymentText: { fontSize: 11, color: '#9CA3AF', marginTop: 4 },
  primaryButton: {
    marginTop: 10,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryButtonText: { fontSize: 14, fontWeight: '700', color: '#022C22' },
});

export default SignupScreen;
