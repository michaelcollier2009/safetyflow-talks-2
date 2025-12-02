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
  Modal,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAppPreferences } from '../context/AppPreferencesContext';

const STRINGS = {
  en: {
    brand: 'SafetyFlow',
    tagline: 'Weekly safety talks, locked to every project.',
    signInTitle: 'Sign in to your account',
    signInSubtitle:
      'Field-first safety tracking for construction, general industry, and mining operations.',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    languageLabel: 'Language',
    safetyFocusLabel: 'Safety focus',
    safetyFocusHelper:
      'This sets your default training pack (you can still run any topic later).',
    safetyChipOshaConstruction: 'OSHA – Construction',
    safetyChipOshaGi: 'OSHA – General Industry',
    safetyChipMsha: 'MSHA – Mining',
    safetyChipHse: 'HSE (UK / EU)',
    safetyChipOhs: 'OHS (Canada / AUS)',
    signInButton: 'Sign in',
    signingIn: 'Signing in…',
    forgotPassword: 'Forgot password?',
    keyPass: 'Sign in with KeyPass',
    noAccount: 'No account yet?',
    createAccount: 'Create your SafetyFlow account',
    missingInfo: 'Missing info',
    missingInfoBody: 'Enter your email and password to sign in.',
    devLoginInfo:
      'Dev mode: signed in locally for testing. In the live release this will validate against your SafetyFlow account.',
    resetNeedEmailBody:
      'Type your email first so we know which account to help with.',
    resetInfo:
      'For this beta, password resets are handled by your company admin or SafetyFlow support (info@getsafetyflow.com).',
    keyPassSoonBody:
      'KeyPass / SSO sign-in will be added after the first public launch.',
    supportLabel: 'Support: info@getsafetyflow.com',
    footerRight: (year: number) => '© ' + year + ' SafetyFlow™',

    pinSignInButton: 'Sign in with 4-digit PIN',
    pinModalTitle: 'Quick PIN sign-in',
    pinModalSubtitle:
      'In the live release, this will unlock your SafetyFlow account using your saved PIN. In this beta, it signs you in for demo purposes only.',
    pinInputLabel: '4-digit PIN',
    pinInputPlaceholder: 'Enter your PIN',
    pinErrorInvalid: 'PIN must be exactly 4 digits.',
    pinDevInfo:
      'Dev note: PIN sign-in is UI-only in this build. In production it will validate your stored PIN securely.',
  },
  es: {
    brand: 'SafetyFlow',
    tagline:
      'Charlas semanales de seguridad, vinculadas a cada proyecto.',
    signInTitle: 'Inicia sesión en tu cuenta',
    signInSubtitle:
      'Seguimiento de seguridad enfocado al campo para construcción, industria general y minería.',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@empresa.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Ingresa tu contraseña',
    languageLabel: 'Idioma',
    safetyFocusLabel: 'Enfoque de seguridad',
    safetyFocusHelper:
      'Esto define tu paquete principal de capacitación (siempre podrás usar otros temas).',
    safetyChipOshaConstruction: 'OSHA – Construcción',
    safetyChipOshaGi: 'OSHA – Industria general',
    safetyChipMsha: 'MSHA – Minería',
    safetyChipHse: 'HSE (Reino Unido / UE)',
    safetyChipOhs: 'OHS (Canadá / AUS)',
    signInButton: 'Iniciar sesión',
    signingIn: 'Iniciando…',
    forgotPassword: '¿Olvidaste tu contraseña?',
    keyPass: 'Iniciar con KeyPass',
    noAccount: '¿Aún no tienes cuenta?',
    createAccount: 'Crea tu cuenta SafetyFlow',
    missingInfo: 'Faltan datos',
    missingInfoBody:
      'Ingresa tu correo y contraseña para iniciar sesión.',
    devLoginInfo:
      'Modo de prueba: sesión iniciada localmente para testing. En producción se validará contra tu cuenta SafetyFlow.',
    resetNeedEmailBody:
      'Escribe tu correo primero para saber qué cuenta ayudar.',
    resetInfo:
      'En esta fase beta, el restablecimiento de contraseña lo maneja tu administrador o el soporte SafetyFlow (info@getsafetyflow.com).',
    keyPassSoonBody:
      'El inicio de sesión con KeyPass / SSO se agregará después del primer lanzamiento público.',
    supportLabel: 'Soporte: info@getsafetyflow.com',
    footerRight: (year: number) => `© ${year} SafetyFlow™`,

    pinSignInButton: 'Iniciar sesión con PIN de 4 dígitos',
    pinModalTitle: 'Inicio rápido con PIN',
    pinModalSubtitle:
      'En la versión en vivo, esto desbloqueará tu cuenta SafetyFlow usando tu PIN guardado. En esta beta solo inicia sesión para demostración.',
    pinInputLabel: 'PIN de 4 dígitos',
    pinInputPlaceholder: 'Ingresa tu PIN',
    pinErrorInvalid:
      'El PIN debe tener exactamente 4 dígitos.',
    pinDevInfo:
      'Nota de prueba: el inicio con PIN es solo interfaz en esta versión. En producción validará tu PIN guardado de forma segura.',
  },
} as const;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const { language, safetyFocus, setLanguage, setSafetyFocus } =
    useAppPreferences();

  const t = STRINGS[language];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<'info' | 'error' | null>(
    null,
  );

  const [pinModalVisible, setPinModalVisible] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const showMessage = (type: 'info' | 'error', message: string) => {
    setStatusType(type);
    setStatusMessage(message);
  };

  const handleLogin = () => {
    if (!email.trim() || !password) {
      showMessage('error', t.missingInfoBody);
      return;
    }

    setLoading(true);
    setStatusMessage(null);
    setStatusType(null);

    // DEV MODE: no backend auth, just move into the app.
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'Home',
          params: {
            language,
            safetyFocus,
          },
        },
      ],
    });

    setLoading(false);
    showMessage('info', t.devLoginInfo);
  };

  const handleForgotPassword = () => {
    if (!email.trim()) {
      showMessage('error', t.resetNeedEmailBody);
      return;
    }
    showMessage('info', t.resetInfo);
  };

  const handleCreateAccount = () => {
    navigation.navigate('Signup');
  };

  const handleKeyPass = () => {
    showMessage('info', t.keyPassSoonBody);
  };

  const toggleLanguage = (lang: 'en' | 'es') => {
    setLanguage(lang);
  };

  const toggleSafetyFocus = (focus: any) => {
    setSafetyFocus(focus);
  };

  const handleSupportPress = () => {
    const email = 'info@getsafetyflow.com';
    Linking.openURL(`mailto:${email}`).catch((err) =>
      console.error('Error opening mail client', err),
    );
  };

  const handleOpenPinModal = () => {
    setPinValue('');
    setPinError(null);
    setStatusMessage(null);
    setStatusType(null);
    setPinModalVisible(true);
  };

  const handleConfirmPin = () => {
    const pinRegex = /^[0-9]{4}$/;
    if (!pinRegex.test(pinValue)) {
      setPinError(t.pinErrorInvalid);
      return;
    }

    setPinModalVisible(false);

    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'Home',
          params: {
            language,
            safetyFocus,
          },
        },
      ],
    });

    showMessage('info', t.pinDevInfo);
  };

  const year = new Date().getFullYear();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{t.brand}</Text>
              <Text style={styles.brandTagline}>{t.tagline}</Text>
            </View>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{t.signInTitle}</Text>
              <Text style={styles.cardSubtitle}>{t.signInSubtitle}</Text>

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
                <Text style={styles.label}>{t.passwordLabel}</Text>
                <View style={styles.passwordRow}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    placeholder={t.passwordPlaceholder}
                    placeholderTextColor="#6B7280"
                    style={[styles.input, styles.passwordInput]}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowPassword((v) => !v)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={18}
                      color="#9CA3AF"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.fieldBlock}>
                <Text style={styles.label}>{t.languageLabel}</Text>
                <View style={styles.chipRow}>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      language === 'en' && styles.chipActive,
                    ]}
                    onPress={() => toggleLanguage('en')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        language === 'en' && styles.chipTextActive,
                      ]}
                    >
                      English (EN)
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      language === 'es' && styles.chipActive,
                    ]}
                    onPress={() => toggleLanguage('es')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        language === 'es' && styles.chipTextActive,
                      ]}
                    >
                      Español (ES)
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.fieldBlock}>
                <Text style={styles.label}>{t.safetyFocusLabel}</Text>
                <Text style={styles.helperText}>
                  {t.safetyFocusHelper}
                </Text>
                <View style={styles.chipRowWrap}>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      safetyFocus === 'OSHA_CONSTRUCTION' &&
                        styles.chipActive,
                    ]}
                    onPress={() =>
                      toggleSafetyFocus('OSHA_CONSTRUCTION')
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        safetyFocus === 'OSHA_CONSTRUCTION' &&
                          styles.chipTextActive,
                      ]}
                    >
                      {t.safetyChipOshaConstruction}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      safetyFocus === 'OSHA_GENERAL_INDUSTRY' &&
                        styles.chipActive,
                    ]}
                    onPress={() =>
                      toggleSafetyFocus('OSHA_GENERAL_INDUSTRY')
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        safetyFocus === 'OSHA_GENERAL_INDUSTRY' &&
                          styles.chipTextActive,
                      ]}
                    >
                      {t.safetyChipOshaGi}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      safetyFocus === 'MSHA' && styles.chipActive,
                    ]}
                    onPress={() => toggleSafetyFocus('MSHA')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        safetyFocus === 'MSHA' &&
                          styles.chipTextActive,
                      ]}
                    >
                      {t.safetyChipMsha}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      safetyFocus === 'HSE' && styles.chipActive,
                    ]}
                    onPress={() => toggleSafetyFocus('HSE')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        safetyFocus === 'HSE' &&
                          styles.chipTextActive,
                      ]}
                    >
                      {t.safetyChipHse}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.chip,
                      safetyFocus === 'OHS' && styles.chipActive,
                    ]}
                    onPress={() => toggleSafetyFocus('OHS')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        safetyFocus === 'OHS' &&
                          styles.chipTextActive,
                      ]}
                    >
                      {t.safetyChipOhs}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleLogin}
                disabled={loading}
              >
                <Text style={styles.primaryButtonText}>
                  {loading ? t.signingIn : t.signInButton}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleOpenPinModal}
              >
                <Text style={styles.secondaryButtonText}>
                  {t.pinSignInButton}
                </Text>
              </TouchableOpacity>

              {statusMessage && (
                <View
                  style={[
                    styles.statusBox,
                    statusType === 'error'
                      ? styles.statusBoxError
                      : styles.statusBoxInfo,
                  ]}
                >
                  <Text
                    style={
                      statusType === 'error'
                        ? styles.statusTextError
                        : styles.statusTextInfo
                    }
                  >
                    {statusMessage}
                  </Text>
                </View>
              )}

              <View style={styles.inlineRow}>
                <TouchableOpacity onPress={handleForgotPassword}>
                  <Text style={styles.linkText}>{t.forgotPassword}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleKeyPass}>
                  <Text style={styles.linkText}>{t.keyPass}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.inlineRowCenter}>
                <Text style={styles.helperText}>{t.noAccount} </Text>
                <TouchableOpacity onPress={handleCreateAccount}>
                  <Text style={styles.linkTextStrong}>
                    {t.createAccount}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.footerRow}>
              <TouchableOpacity onPress={handleSupportPress}>
                <Text style={styles.footerLeft}>{t.supportLabel}</Text>
              </TouchableOpacity>
              <Text style={styles.footerRight}>
                {t.footerRight(year)}
              </Text>
            </View>
          </ScrollView>

          {/* PIN modal */}
          <Modal
            visible={pinModalVisible}
            animationType="slide"
            transparent
            onRequestClose={() => setPinModalVisible(false)}
          >
            <View style={styles.pinModalBackdrop}>
              <View style={styles.pinModalCard}>
                <View style={styles.pinModalHeaderRow}>
                  <Text style={styles.pinModalTitle}>
                    {t.pinModalTitle}
                  </Text>
                  <TouchableOpacity
                    style={styles.pinModalCloseButton}
                    onPress={() => setPinModalVisible(false)}
                  >
                    <Text style={styles.pinModalCloseButtonText}>
                      ✕
                    </Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.pinModalSubtitle}>
                  {t.pinModalSubtitle}
                </Text>

                <View style={styles.fieldBlock}>
                  <Text style={styles.label}>{t.pinInputLabel}</Text>
                  <TextInput
                    value={pinValue}
                    onChangeText={(v) => {
                      setPinValue(v.replace(/[^0-9]/g, '').slice(0, 4));
                      setPinError(null);
                    }}
                    placeholder={t.pinInputPlaceholder}
                    placeholderTextColor="#6B7280"
                    keyboardType="number-pad"
                    secureTextEntry
                    maxLength={4}
                    style={styles.input}
                  />
                  {pinError ? (
                    <Text style={styles.pinErrorText}>{pinError}</Text>
                  ) : null}
                </View>

                <View style={styles.pinButtonsRow}>
                  <TouchableOpacity
                    style={styles.pinCancelButton}
                    onPress={() => setPinModalVisible(false)}
                  >
                    <Text style={styles.pinCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.pinConfirmButton}
                    onPress={handleConfirmPin}
                  >
                    <Text style={styles.pinConfirmText}>Continue</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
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
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  brand: { fontSize: 24, fontWeight: '800', color: '#F9FAFB' },
  brandTagline: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },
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
  fieldBlock: { marginTop: 8, marginBottom: 4 },
  label: { fontSize: 12, color: '#E5E7EB', marginBottom: 4 },
  helperText: { fontSize: 11, color: '#6B7280', marginTop: 2 },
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
  passwordRow: { flexDirection: 'row', alignItems: 'center' },
  passwordInput: { flex: 1 },
  eyeButton: { paddingHorizontal: 8, paddingVertical: 6 },
  chipRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  chipRowWrap: {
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
  chipActive: { backgroundColor: '#22C55E', borderColor: '#22C55E' },
  chipText: { fontSize: 11, color: '#9CA3AF' },
  chipTextActive: { color: '#022C22', fontWeight: '600' },
  primaryButton: {
    marginTop: 14,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryButtonText: { fontSize: 14, fontWeight: '700', color: '#022C22' },
  secondaryButton: {
    marginTop: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#334155',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#020617',
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#E5E7EB',
  },
  statusBox: {
    marginTop: 8,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusBoxError: {
    backgroundColor: '#7F1D1D',
    borderWidth: 1,
    borderColor: '#F97373',
  },
  statusBoxInfo: {
    backgroundColor: '#022C22',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  statusTextError: { fontSize: 11, color: '#FEE2E2' },
  statusTextInfo: { fontSize: 11, color: '#BBF7D0' },
  inlineRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inlineRowCenter: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkText: { fontSize: 12, color: '#0EA5E9' },
  linkTextStrong: { fontSize: 12, color: '#22C55E', fontWeight: '600' },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 4,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#1F2937' },
  dividerText: { fontSize: 11, color: '#6B7280', marginHorizontal: 8 },
  footerRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerLeft: { fontSize: 11, color: '#6B7280' },
  footerRight: { fontSize: 11, color: '#6B7280' },

  // PIN modal styles
  pinModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.9)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  pinModalCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pinModalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  pinModalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  pinModalCloseButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
  },
  pinModalCloseButtonText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  pinModalSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 10,
  },
  pinErrorText: {
    fontSize: 11,
    color: '#FCA5A5',
    marginTop: 4,
  },
  pinButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  pinCancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  pinCancelText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  pinConfirmButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#22C55E',
  },
  pinConfirmText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
});

export default LoginScreen;
