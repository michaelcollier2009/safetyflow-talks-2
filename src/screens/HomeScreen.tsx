import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Linking,
  Modal,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';

import { auth } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';

const STRINGS = {
  en: {
    dashboardTitle: 'SafetyFlow dashboard',
    dashboardSubtitle:
      'Field-first safety control center for projects, trainings, and people.',
    projectsTitle: 'Projects & departments',
    projectsButton: 'Open',
    personnelTitle: 'Manage personnel',
    personnelButton: 'Open',
    weatherTitle: 'Weather overview',
    weatherSummary:
      'Use the detailed weather view to check live hourly and 10-day forecast for your area.',
    weatherDetailsButton: 'Detailed weather',
    shopTitle: 'SafetyFlow Shop (coming soon)',
    shopBody:
      'PPE bundles, hardhats, hi-vis gear, cool safety gadgets, digital safety kits, and vendor partner products will live here once the SafetyFlow Shop goes live.',
    academyTitle: 'SafetyFlow Academy (coming soon)',
    academyBody:
      'Accredited trainings with certifications, specialty courses, and safety leadership tracks will live here so field teams can level up with real credentials.',
    safetyRulesTitle: 'Safety rules lookup',
    safetyRulesBodyHint: '',
    btnOshaConstr: 'OSHA – Construction',
    btnOshaGI: 'OSHA – General industry',
    btnMSHA: 'MSHA – Mining',
    btnCanada: 'Canada – OHS/CSA',
    btnUK: 'UK – HSE',
    newsTitle: 'Construction & safety news',
    newsOSHA: 'OSHA news releases',
    newsConstrDive: 'Construction Dive',
    newsENR: 'ENR – Engineering News-Record',
    newsMSHA: 'MSHA news',
    newsHSE: 'UK HSE news',
    newsCSB: 'US Chemical Safety Board',
    langLabel: 'Language',
    langEN: 'EN',
    langES: 'ES',
    logout: 'Log out',
    footerSupport: 'Support: info@getsafetyflow.com',
    footerRight: (year: number) => '© ' + year + ' SafetyFlow',
    aiButton: 'Ask AI safety',
    chatTitle: 'AI Safety Assistant',
    chatSubtitle:
      'In this beta, this is a preview only. In the live release, it will answer real OSHA / MSHA / HSE safety questions.',
    chatExample:
      'Example: “What are the fall protection requirements for a 12-foot scaffold under OSHA construction?”',
    chatPlaceholder: 'Ask a safety question…',
    chatClose: 'Close',
    chatInfoMessage:
      'Live AI answers will be wired in when the backend and API keys are connected for production.',
  },
  es: {
    dashboardTitle: 'Panel de SafetyFlow',
    dashboardSubtitle:
      'Centro de control de seguridad enfocado en el campo para proyectos, capacitaciones y personal.',
    projectsTitle: 'Proyectos y departamentos',
    projectsButton: 'Abrir',
    personnelTitle: 'Administrar personal',
    personnelButton: 'Abrir',
    weatherTitle: 'Resumen del clima',
    weatherSummary:
      'Usa la vista detallada del clima para revisar pronóstico en vivo por hora y a 10 días en tu zona.',
    weatherDetailsButton: 'Clima detallado',
    shopTitle: 'Tienda SafetyFlow (próximamente)',
    shopBody:
      'Paquetes de EPP, cascos, ropa de alta visibilidad, gadgets de seguridad, kits digitales y productos de proveedores asociados aparecerán aquí cuando la Tienda SafetyFlow esté activa.',
    academyTitle: 'SafetyFlow Academy (próximamente)',
    academyBody:
      'Capacitaciones acreditadas con certificaciones, cursos especiales y rutas de liderazgo en seguridad vivirán aquí para que los equipos de campo suban de nivel con credenciales reales.',
    safetyRulesTitle: 'Consulta de normas de seguridad',
    safetyRulesBodyHint: '',
    btnOshaConstr: 'OSHA – Construcción',
    btnOshaGI: 'OSHA – Industria general',
    btnMSHA: 'MSHA – Minería',
    btnCanada: 'Canadá – OHS/CSA',
    btnUK: 'Reino Unido – HSE',
    newsTitle: 'Noticias de construcción y seguridad',
    newsOSHA: 'Comunicados de OSHA',
    newsConstrDive: 'Construction Dive',
    newsENR: 'ENR – Engineering News-Record',
    newsMSHA: 'Noticias MSHA',
    newsHSE: 'Noticias HSE Reino Unido',
    newsCSB: 'US Chemical Safety Board',
    langLabel: 'Idioma',
    langEN: 'EN',
    langES: 'ES',
    logout: 'Cerrar sesión',
    footerSupport: 'Soporte: info@getsafetyflow.com',
    footerRight: (year: number) => '© ' + year + ' SafetyFlow',
    aiButton: 'Preguntar a IA seguridad',
    chatTitle: 'Asistente de Seguridad IA',
    chatSubtitle:
      'En esta beta es solo vista previa. En la versión en vivo responderá preguntas reales de seguridad (OSHA / MSHA / HSE).',
    chatExample:
      'Ejemplo: “¿Cuáles son los requisitos de protección contra caídas para un andamio de 12 pies según OSHA construcción?”',
    chatPlaceholder: 'Haz una pregunta de seguridad…',
    chatClose: 'Cerrar',
    chatInfoMessage:
      'Las respuestas IA en vivo se activarán cuando el backend y las claves API estén conectadas para producción.',
  },
} as const;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { language, setLanguage } = useAppPreferences();
  const t = STRINGS[language];

  const [chatVisible, setChatVisible] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Error signing out', e);
    } finally {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  const openExternal = (url: string) => {
    Linking.openURL(url).catch((e) =>
      console.error('Error opening URL', e),
    );
  };

  const goToProjects = () => {
    navigation.navigate('Units');
  };

  const goToPersonnel = () => {
    navigation.navigate('Employees');
  };

  const toggleLanguage = (lang: 'en' | 'es') => {
    setLanguage(lang);
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    console.log('AI safety question (preview only):', chatInput);
    setChatInput('');
  };

  const year = new Date().getFullYear();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <View style={styles.topLeft}>
            <Text style={styles.smallLabel}>{t.langLabel}</Text>
            <View style={styles.langToggleRow}>
              <TouchableOpacity
                style={[
                  styles.langChip,
                  language === 'en' && styles.langChipActive,
                ]}
                onPress={() => toggleLanguage('en')}
              >
                <Text
                  style={[
                    styles.langChipText,
                    language === 'en' && styles.langChipTextActive,
                  ]}
                >
                  {t.langEN}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.langChip,
                  language === 'es' && styles.langChipActive,
                ]}
                onPress={() => toggleLanguage('es')}
              >
                <Text
                  style={[
                    styles.langChipText,
                    language === 'es' && styles.langChipTextActive,
                  ]}
                >
                  {t.langES}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={16} color="#F9FAFB" />
            <Text style={styles.logoutText}>{t.logout}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerBlock}>
          <Text style={styles.title}>{t.dashboardTitle}</Text>
          <Text style={styles.subtitle}>{t.dashboardSubtitle}</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 80 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.row}>
            <View style={styles.cardHalf}>
              <Text style={styles.cardTitle}>{t.projectsTitle}</Text>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={goToProjects}
              >
                <Ionicons
                  name="briefcase-outline"
                  size={16}
                  color="#022C22"
                />
                <Text style={styles.primaryButtonText}>
                  {t.projectsButton}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardHalf}>
              <Text style={styles.cardTitle}>{t.personnelTitle}</Text>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={goToPersonnel}
              >
                <Ionicons
                  name="people-outline"
                  size={16}
                  color="#022C22"
                />
                <Text style={styles.primaryButtonText}>
                  {t.personnelButton}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.cardHalf}>
              <Text style={styles.cardTitle}>{t.safetyRulesTitle}</Text>
              <View style={styles.rulesButtonColumn}>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal(
                      'https://www.osha.gov/laws-regs/regulations/standardnumber/1926',
                    )
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.btnOshaConstr}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal(
                      'https://www.osha.gov/laws-regs/regulations/standardnumber/1910',
                    )
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.btnOshaGI}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.msha.gov/regulations')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.btnMSHA}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal(
                      'https://www.canada.ca/en/employment-social-development/services/health-safety.html',
                    )
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.btnCanada}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.hse.gov.uk/')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.btnUK}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cardHalf}>
              <Text style={styles.cardTitle}>{t.newsTitle}</Text>
              <View style={styles.rulesButtonColumn}>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.osha.gov/news/newsreleases')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsOSHA}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.constructiondive.com/')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsConstrDive}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() => openExternal('https://www.enr.com/')}
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsENR}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.msha.gov/news-media')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsMSHA}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://press.hse.gov.uk/')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsHSE}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rulesButton}
                  onPress={() =>
                    openExternal('https://www.csb.gov/newsroom/')
                  }
                >
                  <Text style={styles.rulesButtonText}>
                    {t.newsCSB}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.cardWide}>
            <Text style={styles.cardTitle}>{t.weatherTitle}</Text>
            <Text style={styles.helperText}>{t.weatherSummary}</Text>
            <TouchableOpacity
              style={[styles.primaryButton, { marginTop: 10 }]}
              onPress={() =>
                openExternal('https://weather.com/weather/today')
              }
            >
              <Ionicons
                name="partly-sunny-outline"
                size={16}
                color="#022C22"
              />
              <Text style={styles.primaryButtonText}>
                {t.weatherDetailsButton}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cardWide}>
            <Text style={styles.cardTitle}>{t.shopTitle}</Text>
            <Text style={styles.helperText}>{t.shopBody}</Text>
          </View>

          <View style={styles.cardWide}>
            <Text style={styles.cardTitle}>{t.academyTitle}</Text>
            <Text style={styles.helperText}>{t.academyBody}</Text>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity
              onPress={() => openExternal('mailto:info@getsafetyflow.com')}
            >
              <Text style={styles.footerSupport}>{t.footerSupport}</Text>
            </TouchableOpacity>
            <Text style={styles.footerCopy}>
              {t.footerRight(year)}
            </Text>
          </View>
        </ScrollView>

        <TouchableOpacity
          style={styles.aiFab}
          onPress={() => setChatVisible(true)}
          activeOpacity={0.9}
        >
          <Ionicons
            name="chatbubbles-outline"
            size={18}
            color="#022C22"
          />
          <Text style={styles.aiFabText}>{t.aiButton}</Text>
        </TouchableOpacity>

        <Modal
          visible={chatVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setChatVisible(false)}
        >
          <View style={styles.chatModalBackdrop}>
            <View style={styles.chatModalCard}>
              <View style={styles.chatModalHeaderRow}>
                <Text style={styles.chatModalTitle}>{t.chatTitle}</Text>
                <TouchableOpacity
                  style={styles.chatModalCloseButton}
                  onPress={() => setChatVisible(false)}
                >
                  <Text style={styles.chatModalCloseButtonText}>
                    {t.chatClose}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.chatModalSubtitle}>
                {t.chatSubtitle}
              </Text>

              <View style={styles.chatHistoryBox}>
                <Text style={styles.chatHistoryText}>
                  {t.chatExample}
                </Text>
                <Text style={[styles.chatHistoryText, { marginTop: 8 }]}>
                  {t.chatInfoMessage}
                </Text>
              </View>

              <View style={styles.chatInputRow}>
                <TextInput
                  value={chatInput}
                  onChangeText={setChatInput}
                  placeholder={t.chatPlaceholder}
                  placeholderTextColor="#6B7280"
                  style={styles.chatInput}
                />
                <TouchableOpacity
                  style={styles.chatSendButton}
                  onPress={handleChatSend}
                >
                  <Ionicons name="send" size={16} color="#0B1120" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
    alignItems: 'center',
    marginBottom: 6,
  },
  topLeft: {},
  smallLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  langToggleRow: {
    flexDirection: 'row',
    gap: 6,
  },
  langChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  langChipActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  langChipText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  langChipTextActive: {
    fontSize: 11,
    color: '#022C22',
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoutText: {
    fontSize: 12,
    color: '#F9FAFB',
  },
  headerBlock: {
    marginTop: 4,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  subtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  cardWide: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  cardHalf: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#020617',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  helperText: {
    fontSize: 11,
    color: '#6B7280',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  primaryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  rulesButtonColumn: {
    gap: 6,
    marginTop: 4,
  },
  rulesButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  rulesButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  footer: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#111827',
    paddingTop: 8,
  },
  footerSupport: {
    fontSize: 11,
    color: '#9CA3AF',
    textDecorationLine: 'underline',
  },
  footerCopy: {
    fontSize: 11,
    color: '#4B5563',
    marginTop: 2,
  },
  aiFab: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...Platform.select({
      web: { boxShadow: '0 10px 25px rgba(15,23,42,0.7)' },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.35,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {
        elevation: 8,
      },
    }),
  },
  aiFabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  chatModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.9)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  chatModalCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  chatModalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  chatModalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  chatModalCloseButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
  },
  chatModalCloseButtonText: { fontSize: 12, color: '#E5E7EB' },
  chatModalSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 10,
  },
  chatHistoryBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 10,
    marginBottom: 10,
  },
  chatHistoryText: { fontSize: 12, color: '#E5E7EB' },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  chatInput: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  chatSendButton: {
    marginLeft: 8,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#22C55E',
  },
});

export default HomeScreen;
