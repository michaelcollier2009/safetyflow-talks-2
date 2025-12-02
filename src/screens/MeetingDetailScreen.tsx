// @ts-nocheck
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
  Alert,
  Modal,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../../firebaseConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';
import {
  TrainingTemplate,
  SafetyFocus,
  getPrimaryTrainingsForFocus,
  getSecondaryTrainingsForFocus,
  getNextPrimaryTrainingForFocus,
  getNextSecondaryTrainingForFocus,
} from '../data/trainings';

type WeatherType = string;

type RouteParams = {
  unitId?: string;
  unitName?: string;
  unitType?: string;
  jobNumber?: string;
  jobAddress?: string;
  jobContactName?: string;
  jobContactPhone?: string;
};

const STRINGS = {
  en: {
    backToProject: 'Back to project',
    headingPrefix: 'Weekly Safety Training – ',
    projectInfo: 'Project / department overview',
    leaderLabel: 'Training Instructor',
    locationLabel: 'Exact location / area',
    weatherLabel: 'Weather',
    notesLabel: 'Notes (optional)',
    autoSelectedBadge: 'Auto-selected for this project',
    viewDetails: 'View details',
    hideDetails: 'Hide details',
    printTopic: 'Export / Print',
    openingStory: 'Case File',
    keyFacts: 'Key Facts & References',
    sections: 'Sections',
    crewDiscussion: 'Crew discussion',
    secondaryNoneFound: 'No matching topics found for this focus.',
    saveHeader: 'Save weekly training header',
    cancel: 'Cancel',
    requiredFieldsError:
      'Please make sure a project, instructor, and primary topic are selected.',
    saving: 'Saving…',
    readEn: 'Read aloud (English)',
    readEs: 'Leer en español',
    stopAudio: 'Stop audio',
    volumeLabel: 'Volume',
    volumeQuiet: 'Quiet',
    volumeNormal: 'Normal',
    volumeLoud: 'Loud',
    primaryChange: 'Change primary topic',
    secondaryChange: 'Change secondary topic',
    choosePrimaryTitle: 'Choose primary topic',
    chooseSecondaryTitle: 'Choose secondary topic',
    searchPlaceholder: 'Search topics…',
    repeatWarning:
      'This topic has been used within the last 90 days on this project.',
    primaryTitlePrefix: (base: string) =>
      `${base} primary training topic`,
    secondaryTitlePrefix: (base: string) =>
      `${base} secondary training topic`,
    weeklyTitlePrefix: (base: string) =>
      `${base} weekly safety training`,
    printFailed:
      'Printing/export is available from the web dashboard. Use your browser print/PDF.',

    // Training - Attendance section
    attendanceTitle: 'Training - Attendance',
    attendanceBody:
      'Use these tools to capture who attended this weekly safety training and what topics were covered.',
    attendancePrintButton: 'Print Training - Attendance roster',
    attendanceOpenDigital: 'Open digital roster to sign',
    attendanceSendLink: 'Send roster link by text/email',
  },
  es: {
    backToProject: 'Volver al proyecto',
    headingPrefix: 'Capacitación semanal de seguridad – ',
    projectInfo: 'Resumen del proyecto / departamento',
    leaderLabel: 'Instructor de capacitación',
    locationLabel: 'Ubicación / área exacta',
    weatherLabel: 'Clima',
    notesLabel: 'Notas (opcional)',
    autoSelectedBadge: 'Seleccionado automáticamente',
    viewDetails: 'Ver detalles',
    hideDetails: 'Ocultar detalles',
    printTopic: 'Exportar / Imprimir',
    openingStory: 'Archivo de caso',
    keyFacts: 'Datos clave y referencias',
    sections: 'Secciones',
    crewDiscussion: 'Discusión con la cuadrilla',
    secondaryNoneFound: 'No se encontraron temas para este enfoque.',
    saveHeader: 'Guardar encabezado de capacitación semanal',
    cancel: 'Cancelar',
    requiredFieldsError:
      'Asegúrate de seleccionar proyecto, instructor y tema principal.',
    saving: 'Guardando…',
    readEn: 'Leer en voz alta (inglés)',
    readEs: 'Leer en español',
    stopAudio: 'Detener audio',
    volumeLabel: 'Volumen',
    volumeQuiet: 'Bajo',
    volumeNormal: 'Normal',
    volumeLoud: 'Alto',
    primaryChange: 'Cambiar tema principal',
    secondaryChange: 'Cambiar tema secundario',
    choosePrimaryTitle: 'Elegir tema principal',
    chooseSecondaryTitle: 'Elegir tema secundario',
    searchPlaceholder: 'Buscar temas…',
    repeatWarning:
      'Este tema se ha utilizado en los últimos 90 días en este proyecto.',
    primaryTitlePrefix: (base: string) =>
      `Tema principal de capacitación – ${base}`,
    secondaryTitlePrefix: (base: string) =>
      `Tema secundario de capacitación – ${base}`,
    weeklyTitlePrefix: (base: string) =>
      `Capacitación semanal de seguridad – ${base}`,
    printFailed:
      'La exportación/impresión está disponible en el panel web. Usa imprimir/PDF del navegador.',

    attendanceTitle: 'Lista de asistencia - capacitación',
    attendanceBody:
      'Usa estas herramientas para registrar quién asistió a esta capacitación semanal y qué temas se cubrieron.',
    attendancePrintButton: 'Imprimir lista de asistencia',
    attendanceOpenDigital: 'Abrir lista digital para firmar',
    attendanceSendLink:
      'Enviar enlace de lista por texto/correo',
  },
} as const;

const getFocusLabel = (focus: SafetyFocus): string => {
  switch (focus) {
    case 'OSHA_CONSTRUCTION':
      return 'OSHA Construction';
    case 'OSHA_GENERAL_INDUSTRY':
      return 'OSHA General Industry';
    case 'MSHA':
      return 'MSHA Mining';
    case 'HSE':
      return 'HSE (UK / EU)';
    case 'OHS':
      return 'OHS (Canada / AUS)';
    default:
      return 'General Safety';
  }
};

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

const isWithin90Days = (date: Date): boolean => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays <= 90;
};

// Deterministic meeting key used by TrainingRoster + SavedTrainings
const buildMeetingKey = (
  unitId: string,
  meetingDate: string,
  trainingId: string,
): string => {
  return `${unitId}__${meetingDate}__${trainingId}`;
};

const NewMeetingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { language, safetyFocus: prefsSafetyFocus } = useAppPreferences() as {
    language: 'en' | 'es';
    safetyFocus?: SafetyFocus;
  };

  const t = STRINGS[language];

  const params = route.params as RouteParams | undefined;

  const unitId = params?.unitId;
  const unitName = params?.unitName;
  const unitType = params?.unitType;
  const jobNumber = params?.jobNumber;
  const jobAddress = params?.jobAddress;
  const jobContactName = params?.jobContactName;
  const jobContactPhone = params?.jobContactPhone;

  const safetyFocus: SafetyFocus =
    prefsSafetyFocus ?? 'OSHA_CONSTRUCTION';

  const focusBaseName = (() => {
    switch (safetyFocus) {
      case 'OSHA_CONSTRUCTION':
        return 'OSHA Construction';
      case 'OSHA_GENERAL_INDUSTRY':
        return 'OSHA General Industry';
      case 'MSHA':
        return 'MSHA';
      case 'HSE':
        return 'HSE';
      case 'OHS':
      default:
        return 'OHS';
    }
  })();

  const weeklyTitle = t.weeklyTitlePrefix(focusBaseName);
  const primaryTitle = t.primaryTitlePrefix(focusBaseName);
  const secondaryTitle = t.secondaryTitlePrefix(focusBaseName);

  const today = useMemo(() => new Date(), []);
  const [meetingDate] = useState<string>(formatIsoDate(today));
  const [meetingDisplayDate] = useState<string>(formatDisplayDate(today));

  const [leaderName, setLeaderName] = useState('');
  const [location, setLocation] = useState('');
  const [weather, setWeather] = useState<WeatherType>('');
  const [notes, setNotes] = useState('');

  const [primaryTrainings, setPrimaryTrainings] = useState<TrainingTemplate[]>(
    [],
  );
  const [primaryTraining, setPrimaryTraining] =
    useState<TrainingTemplate | null>(null);
  const [primaryExpanded, setPrimaryExpanded] = useState(true);

  const [secondaryTrainings, setSecondaryTrainings] = useState<
    TrainingTemplate[]
  >([]);
  const [selectedSecondary, setSelectedSecondary] =
    useState<TrainingTemplate | null>(null);
  const [secondaryExpanded, setSecondaryExpanded] = useState(false);

  const [lastUsedMap, setLastUsedMap] = useState<Record<string, Date | null>>(
    {},
  );

  const [isReading, setIsReading] = useState(false);

  // expo-speech volume 0–1
  const [speechVolume, setSpeechVolume] = useState<0.3 | 0.7 | 1>(1);

  const [saving, setSaving] = useState(false);
  const [loadingTopic, setLoadingTopic] = useState(false);

  // CHANGE TOPIC POPUPS
  const [primaryModalVisible, setPrimaryModalVisible] = useState(false);
  const [secondaryModalVisible, setSecondaryModalVisible] = useState(false);
  const [primarySearch, setPrimarySearch] = useState('');
  const [secondarySearch, setSecondarySearch] = useState('');

  useEffect(() => {
    const primary = getPrimaryTrainingsForFocus(safetyFocus);
    const secondary = getSecondaryTrainingsForFocus(safetyFocus);
    setPrimaryTrainings(primary);
    setSecondaryTrainings(secondary);
  }, [safetyFocus]);

  useEffect(() => {
    const pickNextTraining = async () => {
      if (!unitId) {
        const primaryList = getPrimaryTrainingsForFocus(safetyFocus);
        const secondaryList = getSecondaryTrainingsForFocus(safetyFocus);
        setPrimaryTraining(primaryList[0] ?? null);
        setSelectedSecondary(secondaryList[0] ?? null);
        return;
      }

      try {
        setLoadingTopic(true);
        const meetingsRef = collection(db, 'meetings');
        const qRef = query(meetingsRef, where('unitId', '==', unitId));
        const snap = await getDocs(qRef);
        const usedIds: string[] = [];
        const lastUsed: Record<string, Date | null> = {};

        snap.forEach((docSnap) => {
          const data: any = docSnap.data();
          const ids: string[] = [];
          if (data.trainingId) ids.push(String(data.trainingId));
          if (data.secondaryTrainingId)
            ids.push(String(data.secondaryTrainingId));

          const dateStr = data.meetingDate as string | undefined;
          let d: Date | null = null;
          if (dateStr) {
            d = new Date(dateStr);
          } else if (
            data.createdAt &&
            typeof data.createdAt.toDate === 'function'
          ) {
            d = data.createdAt.toDate();
          }

          ids.forEach((id) => {
            usedIds.push(id);
            if (!d) return;
            const existing = lastUsed[id];
            if (!existing || d > existing) {
              lastUsed[id] = d;
            }
          });
        });

        setLastUsedMap(lastUsed);

        const nextPrimary = getNextPrimaryTrainingForFocus(
          safetyFocus,
          usedIds,
        );
        const nextSecondary = getNextSecondaryTrainingForFocus(
          safetyFocus,
          usedIds,
        );

        if (nextPrimary) {
          setPrimaryTraining(nextPrimary);
        } else {
          const fallback =
            getPrimaryTrainingsForFocus(safetyFocus)[0] ?? null;
          setPrimaryTraining(fallback);
        }

        if (nextSecondary) {
          setSelectedSecondary(nextSecondary);
        } else {
          const secondaryFallback =
            getSecondaryTrainingsForFocus(safetyFocus)[0] ?? null;
          setSelectedSecondary(secondaryFallback);
        }
      } catch (err) {
        console.error('Error choosing next training topic', err);
        const fallback =
          getPrimaryTrainingsForFocus(safetyFocus)[0] ?? null;
        const secondaryFallback =
          getSecondaryTrainingsForFocus(safetyFocus)[0] ?? null;
        setPrimaryTraining(fallback);
        setSelectedSecondary(secondaryFallback);
      } finally {
        setLoadingTopic(false);
      }
    };

    void pickNextTraining();
  }, [unitId, safetyFocus]);

  const filteredPrimaryForModal = useMemo(() => {
    const all = primaryTrainings;
    if (!primarySearch.trim()) return all;
    const needle = primarySearch.toLowerCase();
    return all.filter((t) => {
      const haystack = `${t.shortTitle} ${t.fullTitle} ${(t.tags || []).join(
        ' ',
      )}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [primaryTrainings, primarySearch]);

  const filteredSecondaryForModal = useMemo(() => {
    const all = secondaryTrainings;
    if (!secondarySearch.trim()) return all;
    const needle = secondarySearch.toLowerCase();
    return all.filter((t) => {
      const haystack = `${t.shortTitle} ${t.fullTitle} ${(t.tags || []).join(
        ' ',
      )}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [secondaryTrainings, secondarySearch]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const buildSpeechText = (training: TrainingTemplate | null): string => {
    if (!training) return '';
    const parts: string[] = [];

    parts.push(training.fullTitle);
    parts.push('');
    parts.push('Purpose:');
    parts.push(training.purpose);
    parts.push('');
    parts.push(training.openingStory.heading);
    parts.push(training.openingStory.caseTitle);
    parts.push(training.openingStory.body);
    parts.push(`Lesson: ${training.openingStory.lesson}`);
    parts.push('');
    parts.push('Key facts and references:');
    training.keyFactsAndReferences.forEach((f, idx) => {
      parts.push(`${idx + 1}. ${f}`);
    });
    parts.push('');
    training.sections.forEach((s) => {
      parts.push(s.title);
      if (s.body) parts.push(s.body);
      if (s.bullets) {
        s.bullets.forEach((b) => parts.push(`• ${b}`));
      }
      if (s.table) {
        parts.push('Table highlights:');
        s.table.rows.forEach((row) => {
          parts.push(row.join(' — '));
        });
      }
      parts.push('');
    });
    parts.push('Crew discussion questions:');
    training.crewDiscussion.forEach((q, idx) => {
      parts.push(`${idx + 1}. ${q}`);
    });

    return parts.join('\n');
  };

  const stopSpeech = () => {
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    setIsReading(false);
  };

  const handleReadAloud = (lang: 'en' | 'es') => {
    const text = buildSpeechText(primaryTraining);
    if (!text) return;

    try {
      Speech.stop();
      Speech.speak(text, {
        language: lang === 'en' ? 'en-US' : 'es-ES',
        rate: 0.98,
        pitch: 1.0,
        volume: speechVolume,
        onDone: () => setIsReading(false),
        onStopped: () => setIsReading(false),
      });
      setIsReading(true);
    } catch (err) {
      console.error('Speech error', err);
      setIsReading(false);
    }
  };

  const handleReadAloudSecondary = (lang: 'en' | 'es') => {
    const text = buildSpeechText(selectedSecondary);
    if (!text) return;

    try {
      Speech.stop();
      Speech.speak(text, {
        language: lang === 'en' ? 'en-US' : 'es-ES',
        rate: 0.98,
        pitch: 1.0,
        volume: speechVolume,
        onDone: () => setIsReading(false),
        onStopped: () => setIsReading(false),
      });
      setIsReading(true);
    } catch (err) {
      console.error('Speech error', err);
      setIsReading(false);
    }
  };

  const showRepeatWarning = (topic: TrainingTemplate) => {
    const last = lastUsedMap[topic.id];
    if (!last) return;
    if (!isWithin90Days(last)) return;

    if (Platform.OS === 'web') {
      window.alert(t.repeatWarning);
    } else {
      Alert.alert('SafetyFlow', t.repeatWarning);
    }
  };

  const handleSelectPrimaryFromModal = (topic: TrainingTemplate) => {
    showRepeatWarning(topic);
    setPrimaryTraining(topic);
    setPrimaryModalVisible(false);
  };

  const handleSelectSecondaryFromModal = (topic: TrainingTemplate) => {
    showRepeatWarning(topic);
    setSelectedSecondary(topic);
    setSecondaryModalVisible(false);
  };

  const handleSave = async () => {
    if (!unitId || !primaryTraining || !leaderName.trim()) {
      const msg = t.requiredFieldsError;
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return;
    }

    setSaving(true);
    try {
      const meetingsRef = collection(db, 'meetings');
      await addDoc(meetingsRef, {
        meetingType: 'WeeklySafetyTraining',
        meetingDate,
        meetingLocalDateTime: new Date().toLocaleString(),
        ledByName: leaderName.trim(),
        unitId,
        unitName: unitName ?? '',
        unitType: unitType ?? '',
        jobNumber: jobNumber ?? null,
        jobAddress: jobAddress ?? null,
        jobContactName: jobContactName ?? null,
        jobContactPhone: jobContactPhone ?? null,
        trainingId: primaryTraining.id,
        trainingTitle: primaryTraining.fullTitle,
        secondaryTrainingId: selectedSecondary?.id ?? null,
        secondaryTrainingTitle: selectedSecondary?.fullTitle ?? null,
        safetyFocus,
        weather: weather || null,
        location: location.trim() || null,
        notes: notes.trim() || null,
        createdAt: serverTimestamp(),
      });

      stopSpeech();
      navigation.goBack();
    } catch (err) {
      console.error('Error saving meeting', err);
      if (Platform.OS === 'web') {
        window.alert(
          'There was a problem saving this training. Try again.',
        );
      } else {
        Alert.alert(
          'SafetyFlow',
          'There was a problem saving this training. Try again.',
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // EXPORT / PRINT – TRAINING CONTENT
  const buildPrintableHtml = (): string => {
    const primary = primaryTraining;
    const secondary = selectedSecondary;

    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const metaLines: string[] = [];
    metaLines.push(
      `<p><strong>Date:</strong> ${escape(meetingDisplayDate)}</p>`,
    );
    if (unitName)
      metaLines.push(`<p><strong>Project:</strong> ${escape(unitName)}</p>`);
    if (jobNumber)
      metaLines.push(
        `<p><strong>Job #:</strong> ${escape(jobNumber)}</p>`,
      );
    if (leaderName.trim())
      metaLines.push(
        `<p><strong>Training Instructor:</strong> ${escape(
          leaderName.trim(),
        )}</p>`,
      );
    if (location.trim())
      metaLines.push(
        `<p><strong>Location:</strong> ${escape(location.trim())}</p>`,
      );
    if (weather)
      metaLines.push(
        `<p><strong>Weather:</strong> ${escape(String(weather))}</p>`,
      );
    if (notes.trim())
      metaLines.push(
        `<p><strong>Notes:</strong> ${escape(notes.trim())}</p>`,
      );

    const renderTraining = (label: string, t?: TrainingTemplate | null) => {
      if (!t) return '';
      let html = `<h2>${escape(label)} – ${escape(t.fullTitle)}</h2>`;
      html += `<p><strong>Purpose:</strong> ${escape(t.purpose)}</p>`;

      html += `<h3>${escape(t.openingStory.heading)}</h3>`;
      html += `<p><strong>${escape(
        t.openingStory.caseTitle,
      )}</strong></p>`;
      html += `<p>${escape(t.openingStory.body)}</p>`;
      html += `<p><strong>Lesson:</strong> ${escape(
        t.openingStory.lesson,
      )}</p>`;

      if (t.keyFactsAndReferences.length) {
        html += `<h3>${escape('Key Facts & References')}</h3>`;
        html += '<ul>';
        t.keyFactsAndReferences.forEach((f) => {
          html += `<li>${escape(f)}</li>`;
        });
        html += '</ul>';
      }

      if (t.sections.length) {
        html += `<h3>${escape('Sections')}</h3>`;
        t.sections.forEach((s) => {
          html += `<h4>${escape(s.title)}</h4>`;
          if (s.body) html += `<p>${escape(s.body)}</p>`;
          if (s.bullets && s.bullets.length) {
            html += '<ul>';
            s.bullets.forEach((b) => {
              html += `<li>${escape(b)}</li>`;
            });
            html += '</ul>';
          }
          if (s.table) {
            html += '<table border="1" cellspacing="0" cellpadding="4" style="border-collapse:collapse;margin-top:4px;">';
            html += '<tr>';
            s.table.headers.forEach((h) => {
              html += `<th>${escape(h)}</th>`;
            });
            html += '</tr>';
            s.table.rows.forEach((row) => {
              html += '<tr>';
              row.forEach((cell) => {
                html += `<td>${escape(cell)}</td>`;
              });
              html += '</tr>';
            });
            html += '</table>';
          }
        });
      }

      if (t.crewDiscussion.length) {
        html += `<h3>${escape('Crew discussion')}</h3>`;
        html += '<ol>';
        t.crewDiscussion.forEach((q) => {
          html += `<li>${escape(q)}</li>`;
        });
        html += '</ol>';
      }

      html += `<h3>Crew roster & signatures</h3>`;
      html += `<p>(Roster/signatures stored in SafetyFlow – this section will be linked to the attendance roster page.)</p>`;

      return html;
    };

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Training – ${escape(
      primary?.shortTitle || 'SafetyFlow Weekly Training',
    )}</title>
<style>
  body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 24px; color: #111827; }
  h1 { font-size: 22px; margin-bottom: 4px; }
  h2 { font-size: 18px; margin-top: 18px; }
  h3 { font-size: 15px; margin-top: 12px; }
  h4 { font-size: 14px; margin-top: 8px; }
  p { font-size: 13px; line-height: 1.5; }
  ul, ol { font-size: 13px; margin-left: 20px; }
  th { background:#f3f4f6; }
</style>
</head>
<body>
  <h1>Training – ${escape(
    primary?.shortTitle || 'SafetyFlow Weekly Training',
  )}</h1>
  ${metaLines.join('')}
  ${renderTraining('Primary topic', primary || undefined)}
  ${secondary ? renderTraining('Secondary topic', secondary) : ''}
</body>
</html>
    `.trim();

    return html;
  };

  const handlePrintTopic = () => {
    if (Platform.OS === 'web') {
      try {
        const html = buildPrintableHtml();
        const win = window.open('', '_blank');
        if (!win) return;
        win.document.open();
        win.document.write(html);
        win.document.close();
        win.focus();
        win.print();
      } catch (err) {
        console.error('Print error', err);
        window.alert(t.printFailed);
      }
    } else {
      Alert.alert('SafetyFlow', t.printFailed);
    }
  };

  // TRAINING - ATTENDANCE (printable roster tied to topics)
  const buildAttendancePrintableHtml = (): string => {
    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const primaryTitleText =
      primaryTraining?.fullTitle || 'Primary safety topic';
    const secondaryTitleText =
      selectedSecondary?.fullTitle || 'No secondary topic selected';

    const meta: string[] = [];
    meta.push(`<p><strong>Date:</strong> ${escape(meetingDisplayDate)}</p>`);
    if (unitName)
      meta.push(`<p><strong>Project:</strong> ${escape(unitName)}</p>`);
    if (jobNumber)
      meta.push(`<p><strong>Job #:</strong> ${escape(jobNumber)}</p>`);
    meta.push(
      `<p><strong>Primary topic:</strong> ${escape(primaryTitleText)}</p>`,
    );
    meta.push(
      `<p><strong>Secondary topic:</strong> ${escape(
        secondaryTitleText,
      )}</p>`,
    );
    if (leaderName.trim()) {
      meta.push(
        `<p><strong>Training Instructor:</strong> ${escape(
          leaderName.trim(),
        )}</p>`,
      );
    }
    if (location.trim()) {
      meta.push(
        `<p><strong>Location:</strong> ${escape(location.trim())}</p>`,
      );
    }
    if (weather) {
      meta.push(
        `<p><strong>Weather stamp:</strong> ${escape(String(weather))}</p>`,
      );
    }

    let rosterTable = `
<table border="1" cellspacing="0" cellpadding="4" style="border-collapse:collapse;margin-top:8px;width:100%;">
  <tr>
    <th style="background:#f3f4f6;">#</th>
    <th style="background:#f3f4f6;">Name (print)</th>
    <th style="background:#f3f4f6;">Signature</th>
    <th style="background:#f3f4f6;">Present</th>
  </tr>
`;

    for (let i = 1; i <= 30; i++) {
      rosterTable += `
  <tr>
    <td>${i}</td>
    <td>&nbsp;</td>
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
`;
    }

    rosterTable += '</table>';

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Training - Attendance</title>
  <style>
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      padding: 24px;
      color: #111827;
    }
    h1 {
      font-size: 22px;
      margin-bottom: 8px;
    }
    p {
      font-size: 13px;
      line-height: 1.5;
      margin: 2px 0;
    }
  </style>
</head>
<body>
  <h1>Training - Attendance</h1>
  ${meta.join('')}
  ${rosterTable}
</body>
</html>
    `.trim();

    return html;
  };

  const handlePrintAttendanceRoster = () => {
    if (Platform.OS === 'web') {
      try {
        const html = buildAttendancePrintableHtml();
        const win = window.open('', '_blank');
        if (!win) return;
        win.document.open();
        win.document.write(html);
        win.document.close();
        win.focus();
        win.print();
      } catch (err) {
        console.error('Print roster error', err);
        window.alert(
          'There was a problem generating the Training - Attendance roster.',
        );
      }
    } else {
      Alert.alert(
        'SafetyFlow',
        'Training - Attendance roster printing is available from the web dashboard (browser print/PDF).',
      );
    }
  };

  // NEW: wire digital roster button into TrainingRosterScreen
  const handleOpenDigitalRoster = () => {
    if (!unitId || !primaryTraining) {
      const msg =
        'You need a project and primary topic selected before opening the digital roster.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return;
    }

    const meetingKey = buildMeetingKey(
      unitId,
      meetingDate,
      primaryTraining.id,
    );

    navigation.navigate('TrainingRoster', {
      meetingKey,
      unitId,
      meetingDate,
      meetingDisplayDate,
      primaryTitle: primaryTraining.fullTitle,
      secondaryTitle: selectedSecondary?.fullTitle ?? null,
    });
  };

  // Placeholder until you wire a deep link / share URL
  const handleSendRosterLink = () => {
    Alert.alert(
      'SafetyFlow',
      'Once you have a shareable link or deep link for this training, this button can send the digital roster link by text/email. Use the same meeting key used by the digital roster.',
    );
  };

  const saveDisabled =
    saving || loadingTopic || !primaryTraining || !leaderName.trim() || !unitId;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top bar */}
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

          <Text style={styles.screenTitle}>{weeklyTitle}</Text>
          <View style={{ width: 80 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Heading */}
          <View style={styles.headingCard}>
            <Text style={styles.headingLabel}>{t.headingPrefix}</Text>
            <Text style={styles.headingDate}>{meetingDisplayDate}</Text>
          </View>

          {/* Project info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {getFocusLabel(safetyFocus)} – project / department overview
            </Text>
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

          {/* Leader, location, weather */}
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>{t.leaderLabel}</Text>
            <TextInput
              style={styles.input}
              value={leaderName}
              onChangeText={setLeaderName}
              placeholder="Name / title"
              placeholderTextColor="#4B5563"
            />

            <View style={{ height: 10 }} />

            <Text style={styles.fieldLabel}>{t.locationLabel}</Text>
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
              placeholder="Example: West stair tower, Level 3"
              placeholderTextColor="#4B5563"
            />

            <View style={{ height: 10 }} />

            <Text style={styles.fieldLabel}>{t.weatherLabel}</Text>
            <TextInput
              style={styles.input}
              value={weather}
              onChangeText={setWeather}
              placeholder="Example: 78°F, cloudy, light wind"
              placeholderTextColor="#4B5563"
            />
          </View>

          {/* Primary topic */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{primaryTitle}</Text>
              {loadingTopic && (
                <View style={styles.inlineLoading}>
                  <ActivityIndicator color="#E5E7EB" size="small" />
                  <Text style={styles.inlineLoadingText}>Loading…</Text>
                </View>
              )}
            </View>

            {primaryTraining && (
              <>
                <View style={styles.primaryHeaderRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.primaryTitle}>
                      {primaryTraining.shortTitle}
                    </Text>
                    <Text style={styles.primarySubtitle}>
                      {primaryTraining.fullTitle}
                    </Text>
                    {(() => {
                      const last = lastUsedMap[primaryTraining.id];
                      if (!last) return null;
                      return (
                        <Text style={styles.repeatInfoText}>
                          {isWithin90Days(last)
                            ? `Last used on ${formatDisplayDate(
                                last,
                              )} (within last 90 days)`
                            : `Last used on ${formatDisplayDate(last)}`}
                        </Text>
                      );
                    })()}
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <View style={styles.autoBadge}>
                      <Text style={styles.autoBadgeText}>
                        {t.autoSelectedBadge}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Voice controls */}
                <View style={{ marginTop: 14 }}>
                  <Text style={styles.fieldLabel}>{t.volumeLabel}</Text>
                  <View style={styles.chipRow}>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        speechVolume === 0.3 && styles.chipActive,
                      ]}
                      onPress={() => setSpeechVolume(0.3)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          speechVolume === 0.3 && styles.chipTextActive,
                        ]}
                      >
                        {t.volumeQuiet}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        speechVolume === 0.7 && styles.chipActive,
                      ]}
                      onPress={() => setSpeechVolume(0.7)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          speechVolume === 0.7 && styles.chipTextActive,
                        ]}
                      >
                        {t.volumeNormal}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chip,
                        speechVolume === 1 && styles.chipActive,
                      ]}
                      onPress={() => setSpeechVolume(1)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          speechVolume === 1 && styles.chipTextActive,
                        ]}
                      >
                        {t.volumeLoud}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={[styles.chipRow, { marginTop: 8 }]}>
                    <TouchableOpacity
                      style={styles.readButton}
                      onPress={() => handleReadAloud('en')}
                    >
                      <Ionicons
                        name="volume-high-outline"
                        size={16}
                        color="#022C22"
                        style={{ marginRight: 4 }}
                      />
                      <Text style={styles.readButtonText}>
                        {t.readEn}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.readButtonGhost}
                      onPress={() => handleReadAloud('es')}
                    >
                      <Text style={styles.readButtonGhostText}>
                        {t.readEs}
                      </Text>
                    </TouchableOpacity>
                    {isReading && (
                      <TouchableOpacity
                        style={styles.stopButton}
                        onPress={stopSpeech}
                      >
                        <Text style={styles.stopButtonText}>
                          {t.stopAudio}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* Primary controls row: Change topic + View + Print */}
                <View style={styles.primaryControlsRow}>
                  <TouchableOpacity
                    style={styles.changeButton}
                    onPress={() => setPrimaryModalVisible(true)}
                  >
                    <Text style={styles.changeButtonText}>
                      {t.primaryChange}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.primaryControlsRight}>
                    <TouchableOpacity
                      style={styles.viewButton}
                      onPress={() =>
                        setPrimaryExpanded((prev) => !prev)
                      }
                    >
                      <Text style={styles.viewButtonText}>
                        {primaryExpanded
                          ? t.hideDetails
                          : t.viewDetails}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.printButton}
                      onPress={handlePrintTopic}
                    >
                      <Ionicons
                        name="print-outline"
                        size={16}
                        color="#E5E7EB"
                        style={{ marginRight: 4 }}
                      />
                      <Text style={styles.printButtonText}>
                        {t.printTopic}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {primaryExpanded && (
                  <View style={styles.topicDetailBlock}>
                    <Text style={styles.sectionHeading}>Purpose</Text>
                    <Text style={styles.sectionBody}>
                      {primaryTraining.purpose}
                    </Text>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.openingStory}
                      </Text>
                      <Text style={styles.sectionSubheading}>
                        {primaryTraining.openingStory.caseTitle}
                      </Text>
                      <Text style={styles.sectionBody}>
                        {primaryTraining.openingStory.body}
                      </Text>
                      <Text style={styles.sectionBody}>
                        <Text style={{ fontWeight: '700' }}>
                          Lesson:{' '}
                        </Text>
                        {primaryTraining.openingStory.lesson}
                      </Text>
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.keyFacts}
                      </Text>
                      {primaryTraining.keyFactsAndReferences.map(
                        (fact, idx) => (
                          <View key={idx} style={styles.bulletRow}>
                            <Text style={styles.bulletDot}>{'\u2022'}</Text>
                            <Text style={styles.bulletText}>{fact}</Text>
                          </View>
                        ),
                      )}
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.sections}
                      </Text>

                      {primaryTraining.sections.map((s) => (
                        <View key={s.id} style={{ marginTop: 10 }}>
                          <Text style={styles.sectionSubheading}>
                            {s.title}
                          </Text>
                          {s.body && (
                            <Text style={styles.sectionBody}>
                              {s.body}
                            </Text>
                          )}
                          {s.bullets &&
                            s.bullets.map((b, idx) => (
                              <View
                                key={idx}
                                style={styles.bulletRow}
                              >
                                <Text style={styles.bulletDot}>
                                  {'\u2022'}
                                </Text>
                                <Text style={styles.bulletText}>
                                  {b}
                                </Text>
                              </View>
                            ))}
                          {s.table && (
                            <View style={styles.tableWrapper}>
                              <View style={styles.tableHeaderRow}>
                                {s.table.headers.map((h, idx) => (
                                  <Text
                                    key={idx}
                                    style={styles.tableHeaderCell}
                                  >
                                    {h}
                                  </Text>
                                ))}
                              </View>
                              {s.table.rows.map((row, idxRow) => (
                                <View
                                  key={idxRow}
                                  style={styles.tableRow}
                                >
                                  {row.map((cell, idxCell) => (
                                    <Text
                                      key={idxCell}
                                      style={styles.tableCell}
                                    >
                                      {cell}
                                    </Text>
                                  ))}
                                </View>
                              ))}
                            </View>
                          )}
                        </View>
                      ))}
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.crewDiscussion}
                      </Text>
                      {primaryTraining.crewDiscussion.map((q, idx) => (
                        <View key={idx} style={styles.bulletRow}>
                          <Text style={styles.bulletDot}>{idx + 1}.</Text>
                          <Text style={styles.bulletText}>{q}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </>
            )}
          </View>

          {/* Secondary topic */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{secondaryTitle}</Text>
            </View>

            {selectedSecondary && (
              <View style={{ marginTop: 8 }}>
                <Text style={styles.primaryTitle}>
                  {selectedSecondary.shortTitle}
                </Text>
                <Text style={styles.primarySubtitle}>
                  {selectedSecondary.fullTitle}
                </Text>
              </View>
            )}

            {selectedSecondary &&
              (() => {
                const last = lastUsedMap[selectedSecondary.id];
                if (!last) return null;
                return (
                  <Text style={styles.repeatInfoSecondaryText}>
                    {isWithin90Days(last)
                      ? `Last used on ${formatDisplayDate(
                          last,
                        )} (within last 90 days)`
                      : `Last used on ${formatDisplayDate(last)}`}
                  </Text>
                );
              })()}

            <View style={[styles.chipRow, { marginTop: 10 }]}>
              <TouchableOpacity
                style={styles.changeButton}
                onPress={() => setSecondaryModalVisible(true)}
              >
                <Text style={styles.changeButtonText}>
                  {t.secondaryChange}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Read aloud for secondary */}
            {selectedSecondary && (
              <View style={[styles.chipRow, { marginTop: 10 }]}>
                <TouchableOpacity
                  style={styles.readButton}
                  onPress={() => handleReadAloudSecondary('en')}
                >
                  <Ionicons
                    name="volume-high-outline"
                    size={16}
                    color="#022C22"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.readButtonText}>{t.readEn}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.readButtonGhost}
                  onPress={() => handleReadAloudSecondary('es')}
                >
                  <Text style={styles.readButtonGhostText}>
                    {t.readEs}
                  </Text>
                </TouchableOpacity>
                {isReading && (
                  <TouchableOpacity
                    style={styles.stopButton}
                    onPress={stopSpeech}
                  >
                    <Text style={styles.stopButtonText}>
                      {t.stopAudio}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {/* SECONDARY DETAILS TOGGLE + CONTENT */}
            {selectedSecondary && (
              <>
                <View
                  style={[
                    styles.primaryControlsRow,
                    { marginTop: 10 },
                  ]}
                >
                  <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() =>
                      setSecondaryExpanded((prev) => !prev)
                    }
                  >
                    <Text style={styles.viewButtonText}>
                      {secondaryExpanded
                        ? t.hideDetails
                        : t.viewDetails}
                    </Text>
                  </TouchableOpacity>
                </View>

                {secondaryExpanded && (
                  <View style={styles.topicDetailBlock}>
                    <Text style={styles.sectionHeading}>Purpose</Text>
                    <Text style={styles.sectionBody}>
                      {selectedSecondary.purpose}
                    </Text>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.openingStory}
                      </Text>
                      <Text style={styles.sectionSubheading}>
                        {selectedSecondary.openingStory.caseTitle}
                      </Text>
                      <Text style={styles.sectionBody}>
                        {selectedSecondary.openingStory.body}
                      </Text>
                      <Text style={styles.sectionBody}>
                        <Text style={{ fontWeight: '700' }}>
                          Lesson:{' '}
                        </Text>
                        {selectedSecondary.openingStory.lesson}
                      </Text>
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.keyFacts}
                      </Text>
                      {selectedSecondary.keyFactsAndReferences.map(
                        (fact, idx) => (
                          <View
                            key={idx}
                            style={styles.bulletRow}
                          >
                            <Text style={styles.bulletDot}>
                              {'\u2022'}
                            </Text>
                            <Text style={styles.bulletText}>
                              {fact}
                            </Text>
                          </View>
                        ),
                      )}
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.sections}
                      </Text>

                      {selectedSecondary.sections.map((s) => (
                        <View key={s.id} style={{ marginTop: 10 }}>
                          <Text style={styles.sectionSubheading}>
                            {s.title}
                          </Text>
                          {s.body && (
                            <Text style={styles.sectionBody}>
                              {s.body}
                            </Text>
                          )}
                          {s.bullets &&
                            s.bullets.map((b, idx) => (
                              <View
                                key={idx}
                                style={styles.bulletRow}
                              >
                                <Text style={styles.bulletDot}>
                                  {'\u2022'}
                                </Text>
                                <Text style={styles.bulletText}>
                                  {b}
                                </Text>
                              </View>
                            ))}
                          {s.table && (
                            <View style={styles.tableWrapper}>
                              <View style={styles.tableHeaderRow}>
                                {s.table.headers.map((h, idx) => (
                                  <Text
                                    key={idx}
                                    style={styles.tableHeaderCell}
                                  >
                                    {h}
                                  </Text>
                                ))}
                              </View>
                              {s.table.rows.map((row, idxRow) => (
                                <View
                                  key={idxRow}
                                  style={styles.tableRow}
                                >
                                  {row.map((cell, idxCell) => (
                                    <Text
                                      key={idxCell}
                                      style={styles.tableCell}
                                    >
                                      {cell}
                                    </Text>
                                  ))}
                                </View>
                              ))}
                            </View>
                          )}
                        </View>
                      ))}
                    </View>

                    <View style={{ marginTop: 12 }}>
                      <Text style={styles.sectionHeading}>
                        {t.crewDiscussion}
                      </Text>
                      {selectedSecondary.crewDiscussion.map(
                        (q, idx) => (
                          <View
                            key={idx}
                            style={styles.bulletRow}
                          >
                            <Text style={styles.bulletDot}>
                              {idx + 1}.
                            </Text>
                            <Text style={styles.bulletText}>{q}</Text>
                          </View>
                        ),
                      )}
                    </View>
                  </View>
                )}
              </>
            )}
          </View>

          {/* Notes */}
          <View style={styles.card}>
            <Text style={styles.fieldLabel}>{t.notesLabel}</Text>
            <TextInput
              style={[styles.input, { minHeight: 80 }]}
              value={notes}
              onChangeText={setNotes}
              multiline
              placeholder="Notes, observations, or follow-up items"
              placeholderTextColor="#4B5563"
            />
          </View>

          {/* Training - Attendance section */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t.attendanceTitle}</Text>
            <Text style={styles.projectMeta}>{t.attendanceBody}</Text>

            <View style={{ marginTop: 10 }}>
              <TouchableOpacity
                style={styles.primaryButtonWide}
                onPress={handlePrintAttendanceRoster}
              >
                <Text style={styles.primaryButtonWideText}>
                  {t.attendancePrintButton}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: 8 }}>
              <TouchableOpacity
                style={styles.secondaryButtonWide}
                onPress={handleOpenDigitalRoster}
              >
                <Text style={styles.secondaryButtonWideText}>
                  {t.attendanceOpenDigital}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: 8 }}>
              <TouchableOpacity
                style={styles.secondaryButtonWide}
                onPress={handleSendRosterLink}
              >
                <Text style={styles.secondaryButtonWideText}>
                  {t.attendanceSendLink}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleBack}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>{t.cancel}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.saveButton,
                (saving || saveDisabled) && { opacity: 0.8 },
              ]}
              onPress={handleSave}
              disabled={saveDisabled}
            >
              {saving && (
                <ActivityIndicator
                  size="small"
                  color="#022C22"
                  style={{ marginRight: 6 }}
                />
              )}
              <Text style={styles.saveButtonText}>
                {saving ? t.saving : t.saveHeader}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* PRIMARY TOPIC MODAL */}
        <Modal
          visible={primaryModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setPrimaryModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitle}>
                  {t.choosePrimaryTitle}
                </Text>
                <TouchableOpacity
                  onPress={() => setPrimaryModalVisible(false)}
                >
                  <Ionicons
                    name="close"
                    size={20}
                    color="#E5E7EB"
                  />
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.modalSearch}
                value={primarySearch}
                onChangeText={setPrimarySearch}
                placeholder={t.searchPlaceholder}
                placeholderTextColor="#6B7280"
              />
              <ScrollView
                style={styles.modalList}
                contentContainerStyle={{ paddingBottom: 8 }}
              >
                {filteredPrimaryForModal.map((topic) => (
                  <TouchableOpacity
                    key={topic.id}
                    style={styles.modalItem}
                    onPress={() => handleSelectPrimaryFromModal(topic)}
                  >
                    <Text style={styles.modalItemTitle}>
                      {topic.shortTitle}
                    </Text>
                    <Text style={styles.modalItemSubtitle}>
                      {topic.fullTitle}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* SECONDARY TOPIC MODAL */}
        <Modal
          visible={secondaryModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setSecondaryModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitle}>
                  {t.chooseSecondaryTitle}
                </Text>
                <TouchableOpacity
                  onPress={() => setSecondaryModalVisible(false)}
                >
                  <Ionicons
                    name="close"
                    size={20}
                    color="#E5E7EB"
                  />
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.modalSearch}
                value={secondarySearch}
                onChangeText={setSecondarySearch}
                placeholder={t.searchPlaceholder}
                placeholderTextColor="#6B7280"
              />
              <ScrollView
                style={styles.modalList}
                contentContainerStyle={{ paddingBottom: 8 }}
              >
                {filteredSecondaryForModal.length === 0 ? (
                  <Text style={styles.emptyText}>
                    {t.secondaryNoneFound}
                  </Text>
                ) : (
                  filteredSecondaryForModal.map((topic) => (
                    <TouchableOpacity
                      key={topic.id}
                      style={styles.modalItem}
                      onPress={() =>
                        handleSelectSecondaryFromModal(topic)
                      }
                    >
                      <Text style={styles.modalItemTitle}>
                        {topic.shortTitle}
                      </Text>
                      <Text style={styles.modalItemSubtitle}>
                        {topic.fullTitle}
                      </Text>
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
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
    fontWeight: '700',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryHeaderRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  primaryTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  primarySubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  repeatInfoText: {
    fontSize: 10,
    color: '#FBBF24',
    marginTop: 4,
  },
  repeatInfoSecondaryText: {
    fontSize: 10,
    color: '#FBBF24',
    marginTop: 4,
  },
  autoBadge: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  autoBadgeText: {
    fontSize: 10,
    color: '#A7F3D0',
  },
  inlineLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  inlineLoadingText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#22C55E',
  },
  readButtonText: {
    fontSize: 11,
    color: '#022C22',
    fontWeight: '700',
  },
  readButtonGhost: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
  },
  readButtonGhostText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  stopButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#EF4444',
  },
  stopButtonText: {
    fontSize: 11,
    color: '#F9FAFB',
    fontWeight: '700',
  },
  primaryControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  changeButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  changeButtonText: {
    fontSize: 11,
    color: '#A7F3D0',
  },
  primaryControlsRight: {
    flexDirection: 'row',
    marginLeft: 'auto',
    gap: 8,
  },
  viewButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  printButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  printButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  topicDetailBlock: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#111827',
    paddingTop: 10,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  sectionSubheading: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E5E7EB',
    marginTop: 4,
  },
  sectionBody: {
    fontSize: 11,
    color: '#D1D5DB',
    marginTop: 2,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 2,
  },
  bulletDot: {
    fontSize: 11,
    color: '#9CA3AF',
    width: 18,
  },
  bulletText: {
    flex: 1,
    fontSize: 11,
    color: '#D1D5DB',
  },
  tableWrapper: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#020617',
  },
  tableHeaderCell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 4,
    fontSize: 10,
    fontWeight: '700',
    color: '#E5E7EB',
  },
  tableRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#0B1120',
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 4,
    fontSize: 10,
    color: '#D1D5DB',
  },
  emptyText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 4,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.85)',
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
  modalSearch: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    color: '#F9FAFB',
    backgroundColor: '#020617',
    marginBottom: 8,
  },
  modalList: {
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
    marginTop: 4,
  },
  modalItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
  },
  modalItemTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  modalItemSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  primaryButtonWide: {
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonWideText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  secondaryButtonWide: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonWideText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E5E7EB',
  },
});

export default NewMeetingScreen;
