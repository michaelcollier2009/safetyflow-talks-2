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
  doc,
  setDoc,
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
    screenTitle: '',
    projectInfo: '',
    leaderLabel: 'Training Instructor',
    locationLabel: 'Supervisor / Manager',
    weatherLabel: 'Weather',
    notesLabel: 'Notes (optional)',
    autoSelectedBadge: 'Auto-selected for this project',
    viewDetails: 'View details',
    hideDetails: 'Hide details',
    printTopic: 'Export / Print (primary)',
    printTopicSecondary: 'Export / Print (secondary)',
    openingStory: 'Case File',
    keyFacts: 'Key Facts & References',
    sections: 'Sections',
    crewDiscussion: 'Crew discussion',
    viewFullPrimary: 'Open full primary topic',
    viewFullSecondary: 'Open full secondary topic',
    secondaryNoneFound: 'No matching topics found for this focus.',
    saveHeader: 'Save weekly training header',
    saveAndRoster: 'Save & open digital roster',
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
  },
  es: {
    backToProject: 'Volver al proyecto',
    headingPrefix: 'Capacitación semanal de seguridad – ',
    screenTitle: '',
    projectInfo: '',
    leaderLabel: 'Instructor de capacitación',
    locationLabel: 'Supervisor / gerente',
    weatherLabel: 'Clima',
    notesLabel: 'Notas (opcional)',
    autoSelectedBadge: 'Seleccionado automáticamente',
    viewDetails: 'Ver detalles',
    hideDetails: 'Ocultar detalles',
    printTopic: 'Exportar / Imprimir (tema principal)',
    printTopicSecondary: 'Exportar / Imprimir (tema secundario)',
    openingStory: 'Archivo de caso',
    keyFacts: 'Datos clave y referencias',
    sections: 'Secciones',
    crewDiscussion: 'Discusión con la cuadrilla',
    viewFullPrimary: 'Abrir tema principal completo',
    viewFullSecondary: 'Abrir tema secundario completo',
    secondaryNoneFound: 'No se encontraron temas para este enfoque.',
    saveHeader: 'Guardar encabezado de capacitación semanal',
    saveAndRoster: 'Guardar y abrir lista digital',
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
  },
} as const;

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

const buildTrainingHtmlSection = (
  label: string,
  training: TrainingTemplate | null,
): string => {
  if (!training) return '';

  const escape = (v: string) =>
    v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let html = `<h2>${escape(label)} – ${escape(training.fullTitle)}</h2>`;
  html += `<p><strong>Purpose:</strong> ${escape(training.purpose)}</p>`;

  html += `<h3>${escape(training.openingStory.heading)}</h3>`;
  html += `<p><strong>${escape(
    training.openingStory.caseTitle,
  )}</strong></p>`;
  html += `<p>${escape(training.openingStory.body)}</p>`;
  html += `<p><em>Lesson:</em> ${escape(
    training.openingStory.lesson,
  )}</p>`;

  if (training.keyFactsAndReferences.length > 0) {
    html += '<h3>Key facts &amp; references</h3><ul>';
    for (const fact of training.keyFactsAndReferences) {
      html += `<li>${escape(fact)}</li>`;
    }
    html += '</ul>';
  }

  if (training.sections.length > 0) {
    html += '<h3>Sections</h3>';
    for (const section of training.sections) {
      html += `<h4>${escape(section.title)}</h4>`;
      if (section.body) {
        html += `<p>${escape(section.body)}</p>`;
      }
      if (section.bullets && section.bullets.length > 0) {
        html += '<ul>';
        for (const bullet of section.bullets) {
          html += `<li>${escape(bullet)}</li>`;
        }
        html += '</ul>';
      }
      if (section.table) {
        html += '<table border="1" cellpadding="4" cellspacing="0">';
        for (const row of section.table.rows) {
          html += '<tr>';
          for (const cell of row) {
            html += `<td>${escape(cell)}</td>`;
          }
          html += '</tr>';
        }
        html += '</table>';
      }
    }
  }

  if (training.crewDiscussion.length > 0) {
    html += '<h3>Crew discussion</h3><ol>';
    for (const q of training.crewDiscussion) {
      html += `<li>${escape(q)}</li>`;
    }
    html += '</ol>';
  }

  return html;
};

const NewMeetingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const params = route.params as RouteParams | undefined;

  const { language, safetyFocus: prefsSafetyFocus } = useAppPreferences();
  const t = STRINGS[language];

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

  const today = useMemo(() => new Date(), []);
  const [meetingDate] = useState<string>(formatIsoDate(today));
  const [meetingDisplayDate] = useState<string>(
    formatDisplayDate(today),
  );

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

  const [lastUsedMap, setLastUsedMap] = useState<
    Record<string, Date | null>
  >({});

  const [isReading, setIsReading] = useState(false);
  const [speechVolume, setSpeechVolume] = useState<0.3 | 0.7 | 1>(1);

  const [saving, setSaving] = useState(false);
  const [loadingTopic, setLoadingTopic] = useState(false);

  const [primaryModalVisible, setPrimaryModalVisible] = useState(false);
  const [secondaryModalVisible, setSecondaryModalVisible] =
    useState(false);
  const [primarySearch, setPrimarySearch] = useState('');
  const [secondarySearch, setSecondarySearch] = useState('');
  const [primaryReaderVisible, setPrimaryReaderVisible] = useState(false);
  const [secondaryReaderVisible, setSecondaryReaderVisible] =
    useState(false);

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
        const secondaryList = getSecondaryTrainingsForFocus(
          safetyFocus,
        );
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

    console.log(
      'SafetyFlow: topic reused within 90 days on this project',
      topic.id,
    );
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

  const buildMetaHtml = (): string => {
    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const lines: string[] = [];
    lines.push(
      `<p><strong>Date:</strong> ${escape(meetingDisplayDate)}</p>`,
    );
    if (unitName)
      lines.push(`<p><strong>Project:</strong> ${escape(unitName)}</p>`);
    if (jobNumber)
      lines.push(
        `<p><strong>Job #:</strong> ${escape(jobNumber)}</p>`,
      );
    if (leaderName.trim())
      lines.push(
        `<p><strong>Training Instructor:</strong> ${escape(
          leaderName.trim(),
        )}</p>`,
      );
    if (location.trim())
      lines.push(
        `<p><strong>Location:</strong> ${escape(location.trim())}</p>`,
      );
    if (weather)
      lines.push(
        `<p><strong>Weather:</strong> ${escape(String(weather))}</p>`,
      );
    if (notes.trim())
      lines.push(
        `<p><strong>Notes:</strong> ${escape(notes.trim())}</p>`,
      );

    return lines.join('\n');
  };

  const buildPrintableHtmlPrimary = (): string => {
    const meta = buildMetaHtml();
    const primarySection = buildTrainingHtmlSection(
      'Primary',
      primaryTraining,
    );

    const html =
      '<!DOCTYPE html><html><head><meta charset="utf-8" />' +
      `<title>${weeklyTitle}</title>` +
      '</head><body>' +
      `<h1>${weeklyTitle}</h1>` +
      meta +
      primarySection +
      '</body></html>';

    return html;
  };

  const buildPrintableHtmlSecondary = (): string => {
    if (!selectedSecondary) return '';
    const meta = buildMetaHtml();
    const secondarySection = buildTrainingHtmlSection(
      'Secondary',
      selectedSecondary,
    );

    const html =
      '<!DOCTYPE html><html><head><meta charset="utf-8" />' +
      `<title>${weeklyTitle}</title>` +
      '</head><body>' +
      `<h1>${weeklyTitle}</h1>` +
      meta +
      secondarySection +
      '</body></html>';

    return html;
  };

  
  const buildManualRosterHtml = (): string => {
    const meta = buildMetaHtml();
    const primaryTitle = primaryTraining?.fullTitle ?? '';
    const secondaryTitle = selectedSecondary?.fullTitle ?? '';
    const escape = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    let rows = '';
    for (let i = 0; i < 30; i++) {
      rows += '<tr>' +
        '<td style="padding:6px 4px;border-bottom:1px solid #000;width:60%;">&nbsp;</td>' +
        '<td style="padding:6px 4px;border-bottom:1px solid #000;width:40%;">&nbsp;</td>' +
        '</tr>';
    }

    const topicsLine = escape(
      [primaryTitle, secondaryTitle].filter(Boolean).join(' | '),
    );

    const html =
      '<!DOCTYPE html><html><head><meta charset="utf-8" />' +
      `<title>${escape(weeklyTitle)} – Attendance Roster</title>` +
      '</head><body>' +
      `<h1>${escape(weeklyTitle)} – Attendance Roster</h1>` +
      meta +
      (topicsLine
        ? `<p><strong>Training topics:</strong> ${topicsLine}</p>`
        : '') +
      '<table style="border-collapse:collapse;margin-top:16px;width:100%;"><thead><tr>' +
      '<th style="padding:6px 4px;border-bottom:1px solid #000;text-align:left;">Printed name</th>' +
      '<th style="padding:6px 4px;border-bottom:1px solid #000;text-align:left;">Signature / initials</th>' +
      '</tr></thead><tbody>' +
      rows +
      '</tbody></table>' +
      '</body></html>';

    return html;
  };

const openPrintHtml = (html: string) => {
    if (!html) return;

    if (Platform.OS === 'web') {
      const win = window.open('', '_blank');
      if (!win) return;
      win.document.write(html);
      win.document.close();
      win.focus();
    } else {
      Alert.alert('SafetyFlow', t.printFailed);
    }
  };

  const handlePrintPrimary = () => {
    const html = buildPrintableHtmlPrimary();
    openPrintHtml(html);
  };


  const handlePrintManualRoster = () => {
    const html = buildManualRosterHtml();
    openPrintHtml(html);
  };

  const handlePrintSecondary = () => {
    const html = buildPrintableHtmlSecondary();
    openPrintHtml(html);
  };

  const saveMeeting = async (): Promise<string | null> => {
    if (!unitId || !primaryTraining || !leaderName.trim()) {
      const msg = t.requiredFieldsError;
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return null;
    }

    setSaving(true);
    try {
      const meetingsRef = collection(db, 'meetings');
      const docRef = await addDoc(meetingsRef, {
        meetingType: 'WeeklySafetyTraining',
        meetingDate,
        meetingDisplayDate,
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

      const meetingKey = docRef.id;
      // Store the id back on the doc for easier linking if needed later
      await setDoc(
        doc(db, 'meetings', meetingKey),
        { meetingKey },
        { merge: true },
      );

      stopSpeech();
      return meetingKey;
    } catch (err) {
      console.error('Error saving meeting', err);
      const msg =
        'There was a problem saving this training. Try again.';
      if (Platform.OS === 'web') {
        window.alert(msg);
      } else {
        Alert.alert('SafetyFlow', msg);
      }
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveHeaderOnly = async () => {
    const key = await saveMeeting();
    if (!key) return;
    navigation.goBack();
  };

  const handleSaveAndOpenRoster = async () => {
    const meetingKey = await saveMeeting();
    if (!meetingKey || !unitId || !primaryTraining) return;

    navigation.navigate('TrainingRoster', {
      meetingKey,
      unitId,
      meetingDate,
      meetingDisplayDate,
      primaryTitle: primaryTraining.fullTitle,
      secondaryTitle: selectedSecondary?.fullTitle ?? null,
    });
  };

  const volumeLabel = (() => {
    if (speechVolume === 0.3) return t.volumeQuiet;
    if (speechVolume === 0.7) return t.volumeNormal;
    return t.volumeLoud;
  })();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top header */}
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons
              name="chevron-back"
              size={18}
              color="#E5E7EB"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.backText}>{t.backToProject}</Text>
          </TouchableOpacity>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Project overview card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{weeklyTitle}</Text>
            <Text style={styles.metaText}>
              {unitName || jobNumber || jobAddress
                ? unitName || jobNumber || jobAddress
                : 'No project selected'}
            </Text>
            {jobNumber ? (
              <Text style={styles.metaText}>Job # {jobNumber}</Text>
            ) : null}
            {jobAddress ? (
              <Text style={styles.metaText}>{jobAddress}</Text>
            ) : null}
            {jobContactName ? (
              <Text style={styles.metaText}>
                Contact: {jobContactName}
                {jobContactPhone ? ` • ${jobContactPhone}` : ''}
              </Text>
            ) : null}
          </View>

          {/* Header fields */}
          <View style={styles.card}>
            <View style={styles.fieldBlock}>
              <Text style={styles.label}>{t.leaderLabel}</Text>
              <TextInput
                value={leaderName}
                onChangeText={setLeaderName}
                placeholder="e.g. Michael Collier"
                placeholderTextColor="#6B7280"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldBlockRow}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>{t.locationLabel}</Text>
                <TextInput
                  value={location}
                  onChangeText={setLocation}
                  placeholder="e.g. Supervisor / manager name"
                  placeholderTextColor="#6B7280"
                  style={styles.input}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text style={styles.label}>{t.weatherLabel}</Text>
                <TextInput
                  value={weather}
                  onChangeText={setWeather}
                  placeholder="e.g. 78°F, cloudy"
                  placeholderTextColor="#6B7280"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.fieldBlock}>
              <Text style={styles.label}>{t.notesLabel}</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Notes, special hazards, visitors, etc."
                placeholderTextColor="#6B7280"
                style={[styles.input, styles.notesInput]}
                multiline
              />
            </View>
          </View>

          {/* Primary topic card */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Primary topic</Text>
              {loadingTopic ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator size="small" color="#A5B4FC" />
                  <Text style={styles.metaTextSmall}>Choosing topic…</Text>
                </View>
              ) : null}
            </View>

            {primaryTraining ? (
              <>
                <View style={styles.topicBadgeRow}>
                  <Text style={styles.topicTitle}>
                    {primaryTraining.fullTitle}
                  </Text>
                  <View style={styles.autoBadge}>
                    <Text style={styles.autoBadgeText}>
                      {t.autoSelectedBadge}
                    </Text>
                  </View>
                </View>
                <Text style={styles.metaTextSmall}>
                  {primaryTraining.purpose}
                </Text>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.chip}
                    onPress={() => setPrimaryModalVisible(true)}
                  >
                    <Text style={styles.chipText}>{t.primaryChange}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.chip}
                    onPress={() => setPrimaryExpanded((v) => !v)}
                  >
                    <Text style={styles.chipText}>
                      {primaryExpanded ? t.hideDetails : t.viewDetails}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={[styles.row, { marginTop: 8 }]}>
                  <Text style={styles.label}>{t.volumeLabel}:</Text>
                  <View style={styles.chipsRow}>
                    <TouchableOpacity
                      style={[
                        styles.chipSmall,
                        speechVolume === 0.3 && styles.chipSmallActive,
                      ]}
                      onPress={() => setSpeechVolume(0.3)}
                    >
                      <Text
                        style={[
                          styles.chipSmallText,
                          speechVolume === 0.3 && styles.chipSmallTextActive,
                        ]}
                      >
                        {t.volumeQuiet}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chipSmall,
                        speechVolume === 0.7 && styles.chipSmallActive,
                      ]}
                      onPress={() => setSpeechVolume(0.7)}
                    >
                      <Text
                        style={[
                          styles.chipSmallText,
                          speechVolume === 0.7 && styles.chipSmallTextActive,
                        ]}
                      >
                        {t.volumeNormal}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.chipSmall,
                        speechVolume === 1 && styles.chipSmallActive,
                      ]}
                      onPress={() => setSpeechVolume(1)}
                    >
                      <Text
                        style={[
                          styles.chipSmallText,
                          speechVolume === 1 && styles.chipSmallTextActive,
                        ]}
                      >
                        {t.volumeLoud}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => handleReadAloud('en')}
                    disabled={isReading}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.readEn}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => handleReadAloud('es')}
                    disabled={isReading}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.readEs}
                    </Text>
                  </TouchableOpacity>
                  {isReading && (
                    <TouchableOpacity
                      style={styles.secondaryButton}
                      onPress={stopSpeech}
                    >
                      <Text style={styles.secondaryButtonText}>
                        {t.stopAudio}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => setPrimaryReaderVisible(true)}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.viewFullPrimary}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.secondaryButton, { marginTop: 8 }]}
                  onPress={handlePrintPrimary}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t.printTopic}
                  </Text>
                </TouchableOpacity>

                {primaryExpanded && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.sectionHeading}>
                      {t.openingStory}
                    </Text>
                    <Text style={styles.metaTextSmall}>
                      {primaryTraining.openingStory.caseTitle}
                    </Text>
                    <Text style={styles.metaTextSmall}>
                      {primaryTraining.openingStory.body}
                    </Text>

                    <Text style={styles.sectionHeading}>
                      {t.keyFacts}
                    </Text>
                    {primaryTraining.keyFactsAndReferences.map(
                      (fact, idx) => (
                        <Text
                          key={idx}
                          style={styles.metaTextSmall}
                        >{`• ${fact}`}</Text>
                      ),
                    )}

                    <Text style={styles.sectionHeading}>
                      {t.sections}
                    </Text>
                    {primaryTraining.sections.map((section, idx) => (
                      <View key={idx} style={{ marginTop: 4 }}>
                        <Text style={styles.sectionTitle}>
                          {section.title}
                        </Text>
                        {section.body ? (
                          <Text style={styles.metaTextSmall}>
                            {section.body}
                          </Text>
                        ) : null}
                      </View>
                    ))}

                    <Text style={styles.sectionHeading}>
                      {t.crewDiscussion}
                    </Text>
                    {primaryTraining.crewDiscussion.map((q, idx) => (
                      <Text
                        key={idx}
                        style={styles.metaTextSmall}
                      >{`${idx + 1}. ${q}`}</Text>
                    ))}
                  </View>
                )}
              </>
            ) : (
              <Text style={styles.metaTextSmall}>
                {loadingTopic
                  ? 'Choosing best topic…'
                  : 'No topic available for this focus.'}
              </Text>
            )}
          </View>

          {/* Secondary topic card */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Secondary topic</Text>
            </View>

            {selectedSecondary ? (
              <>
                <View style={styles.topicBadgeRow}>
                  <Text style={styles.topicTitle}>
                    {selectedSecondary.fullTitle}
                  </Text>
                </View>
                <Text style={styles.metaTextSmall}>
                  {selectedSecondary.purpose}
                </Text>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.chip}
                    onPress={() => setSecondaryModalVisible(true)}
                  >
                    <Text style={styles.chipText}>
                      {t.secondaryChange}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.chip}
                    onPress={() =>
                      setSecondaryExpanded((v) => !v)
                    }
                  >
                    <Text style={styles.chipText}>
                      {secondaryExpanded ? t.hideDetails : t.viewDetails}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => handleReadAloudSecondary('en')}
                    disabled={isReading}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.readEn}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => handleReadAloudSecondary('es')}
                    disabled={isReading}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.readEs}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.chipsRow}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => setSecondaryReaderVisible(true)}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {t.viewFullSecondary}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.secondaryButton, { marginTop: 8 }]}
                  onPress={handlePrintSecondary}
                >
                  <Text style={styles.secondaryButtonText}>
                    {t.printTopicSecondary}
                  </Text>
                </TouchableOpacity>

                {secondaryExpanded && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.sectionHeading}>
                      {t.openingStory}
                    </Text>
                    <Text style={styles.metaTextSmall}>
                      {selectedSecondary.openingStory.caseTitle}
                    </Text>
                    <Text style={styles.metaTextSmall}>
                      {selectedSecondary.openingStory.body}
                    </Text>

                    <Text style={styles.sectionHeading}>
                      {t.keyFacts}
                    </Text>
                    {selectedSecondary.keyFactsAndReferences.map(
                      (fact, idx) => (
                        <Text
                          key={idx}
                          style={styles.metaTextSmall}
                        >{`• ${fact}`}</Text>
                      ),
                    )}

                    <Text style={styles.sectionHeading}>
                      {t.sections}
                    </Text>
                    {selectedSecondary.sections.map((section, idx) => (
                      <View key={idx} style={{ marginTop: 4 }}>
                        <Text style={styles.sectionTitle}>
                          {section.title}
                        </Text>
                        {section.body ? (
                          <Text style={styles.metaTextSmall}>
                            {section.body}
                          </Text>
                        ) : null}
                      </View>
                    ))}

                    <Text style={styles.sectionHeading}>
                      {t.crewDiscussion}
                    </Text>
                    {selectedSecondary.crewDiscussion.map((q, idx) => (
                      <Text
                        key={idx}
                        style={styles.metaTextSmall}
                      >{`${idx + 1}. ${q}`}</Text>
                    ))}
                  </View>
                )}
              </>
            ) : (
              <Text style={styles.metaTextSmall}>
                {t.secondaryNoneFound}
              </Text>
            )}
          </View>

          {/* Bottom actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handlePrintManualRoster}
            >
              <Text style={styles.secondaryButtonText}>
                Print manual attendance roster
              </Text>
            </TouchableOpacity>
          </View>


          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[
                styles.primaryButton,
                saving && styles.primaryButtonDisabled,
              ]}
              onPress={handleSaveHeaderOnly}
              disabled={saving}
            >
              <Text style={styles.primaryButtonText}>
                {saving ? t.saving : t.saveHeader}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[
                styles.secondaryCallToAction,
                saving && styles.primaryButtonDisabled,
              ]}
              onPress={handleSaveAndOpenRoster}
              disabled={saving}
            >
              <Text style={styles.secondaryCallToActionText}>
                {t.saveAndRoster}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.metaTextSmallCenter}>
            {t.volumeLabel}: {volumeLabel}
          </Text>
        </ScrollView>

        {/* Primary topic modal */}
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
                  <Text style={styles.modalCloseText}>{t.cancel}</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                value={primarySearch}
                onChangeText={setPrimarySearch}
                placeholder={t.searchPlaceholder}
                placeholderTextColor="#6B7280"
                style={styles.modalSearchInput}
              />
              <ScrollView
                style={{ maxHeight: 320, marginTop: 6 }}
                keyboardShouldPersistTaps="handled"
              >
                {filteredPrimaryForModal.map((topic) => (
                  <TouchableOpacity
                    key={topic.id}
                    style={styles.modalTopicRow}
                    onPress={() => handleSelectPrimaryFromModal(topic)}
                  >
                    <Text style={styles.modalTopicTitle}>
                      {topic.fullTitle}
                    </Text>
                    <Text style={styles.modalTopicSubtitle}>
                      {topic.purpose}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Secondary topic modal */}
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
                  <Text style={styles.modalCloseText}>{t.cancel}</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                value={secondarySearch}
                onChangeText={setSecondarySearch}
                placeholder={t.searchPlaceholder}
                placeholderTextColor="#6B7280"
                style={styles.modalSearchInput}
              />
              <ScrollView
                style={{ maxHeight: 320, marginTop: 6 }}
                keyboardShouldPersistTaps="handled"
              >
                {filteredSecondaryForModal.map((topic) => (
                  <TouchableOpacity
                    key={topic.id}
                    style={styles.modalTopicRow}
                    onPress={() =>
                      handleSelectSecondaryFromModal(topic)
                    }
                  >
                    <Text style={styles.modalTopicTitle}>
                      {topic.fullTitle}
                    </Text>
                    <Text style={styles.modalTopicSubtitle}>
                      {topic.purpose}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {primaryTraining && (
          <Modal
            visible={primaryReaderVisible}
            transparent
            animationType="slide"
            onRequestClose={() => setPrimaryReaderVisible(false)}
          >
            <View style={styles.modalBackdrop}>
              <View style={[styles.modalCard, { maxHeight: '90%' }]}>
                <View style={styles.modalHeaderRow}>
                  <Text style={styles.modalTitle}>
                    {primaryTraining.fullTitle}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setPrimaryReaderVisible(false)}
                  >
                    <Text style={styles.modalCloseText}>
                      {t.cancel}
                    </Text>
                  </TouchableOpacity>
                </View>
                <ScrollView
                  style={{ marginTop: 8 }}
                  keyboardShouldPersistTaps="handled"
                >
                  <Text style={styles.sectionHeading}>
                    {t.openingStory}
                  </Text>
                  <Text style={styles.metaTextSmall}>
                    {primaryTraining.openingStory.caseTitle}
                  </Text>
                  <Text style={styles.metaTextSmall}>
                    {primaryTraining.openingStory.body}
                  </Text>
                  <Text style={styles.sectionHeading}>
                    {t.keyFacts}
                  </Text>
                  {primaryTraining.keyFactsAndReferences.map(
                    (fact, idx) => (
                      <Text
                        key={idx}
                        style={styles.metaTextSmall}
                      >{`• ${fact}`}</Text>
                    ),
                  )}
                  <Text style={styles.sectionHeading}>
                    {t.sections}
                  </Text>
                  {primaryTraining.sections.map((section, idx) => (
                    <View key={idx} style={{ marginTop: 4 }}>
                      <Text style={styles.sectionTitle}>
                        {section.title}
                      </Text>
                      {section.body ? (
                        <Text style={styles.metaTextSmall}>
                          {section.body}
                        </Text>
                      ) : null}
                      {section.bullets &&
                        section.bullets.map((b, i) => (
                          <Text
                            key={i}
                            style={styles.metaTextSmall}
                          >{`• ${b}`}</Text>
                        ))}
                    </View>
                  ))}
                  <Text style={styles.sectionHeading}>
                    {t.crewDiscussion}
                  </Text>
                  {primaryTraining.crewDiscussion.map((q, idx) => (
                    <Text
                      key={idx}
                      style={styles.metaTextSmall}
                    >{`${idx + 1}. ${q}`}</Text>
                  ))}
                </ScrollView>
              </View>
            </View>
          </Modal>
        )}

        {selectedSecondary && (
          <Modal
            visible={secondaryReaderVisible}
            transparent
            animationType="slide"
            onRequestClose={() => setSecondaryReaderVisible(false)}
          >
            <View style={styles.modalBackdrop}>
              <View style={[styles.modalCard, { maxHeight: '90%' }]}>
                <View style={styles.modalHeaderRow}>
                  <Text style={styles.modalTitle}>
                    {selectedSecondary.fullTitle}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setSecondaryReaderVisible(false)}
                  >
                    <Text style={styles.modalCloseText}>
                      {t.cancel}
                    </Text>
                  </TouchableOpacity>
                </View>
                <ScrollView
                  style={{ marginTop: 8 }}
                  keyboardShouldPersistTaps="handled"
                >
                  <Text style={styles.sectionHeading}>
                    {t.openingStory}
                  </Text>
                  <Text style={styles.metaTextSmall}>
                    {selectedSecondary.openingStory.caseTitle}
                  </Text>
                  <Text style={styles.metaTextSmall}>
                    {selectedSecondary.openingStory.body}
                  </Text>
                  <Text style={styles.sectionHeading}>
                    {t.keyFacts}
                  </Text>
                  {selectedSecondary.keyFactsAndReferences.map(
                    (fact, idx) => (
                      <Text
                        key={idx}
                        style={styles.metaTextSmall}
                      >{`• ${fact}`}</Text>
                    ),
                  )}
                  <Text style={styles.sectionHeading}>
                    {t.sections}
                  </Text>
                  {selectedSecondary.sections.map((section, idx) => (
                    <View key={idx} style={{ marginTop: 4 }}>
                      <Text style={styles.sectionTitle}>
                        {section.title}
                      </Text>
                      {section.body ? (
                        <Text style={styles.metaTextSmall}>
                          {section.body}
                        </Text>
                      ) : null}
                      {section.bullets &&
                        section.bullets.map((b, i) => (
                          <Text
                            key={i}
                            style={styles.metaTextSmall}
                          >{`• ${b}`}</Text>
                        ))}
                    </View>
                  ))}
                  <Text style={styles.sectionHeading}>
                    {t.crewDiscussion}
                  </Text>
                  {selectedSecondary.crewDiscussion.map((q, idx) => (
                    <Text
                      key={idx}
                      style={styles.metaTextSmall}
                    >{`${idx + 1}. ${q}`}</Text>
                  ))}
                </ScrollView>
              </View>
            </View>
          </Modal>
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
    paddingBottom: 12,
  },
  scroll: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#020617',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  metaTextSmall: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  metaTextSmallCenter: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 4,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  topicBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    justifyContent: 'space-between',
    gap: 8,
  },
  topicTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  autoBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#022C22',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  autoBadgeText: {
    fontSize: 10,
    color: '#BBF7D0',
    fontWeight: '600',
  },
  fieldBlock: { marginTop: 4, marginBottom: 4 },
  fieldBlockRow: {
    marginTop: 4,
    marginBottom: 4,
    flexDirection: 'row',
  },
  label: {
    fontSize: 12,
    color: '#E5E7EB',
    marginBottom: 4,
  },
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
  notesInput: {
    minHeight: 64,
    textAlignVertical: 'top',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#020617',
  },
  chipText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  chipSmall: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#020617',
    marginLeft: 6,
  },
  chipSmallActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  chipSmallText: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  chipSmallTextActive: {
    color: '#022C22',
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionHeading: {
    fontSize: 12,
    color: '#E5E7EB',
    fontWeight: '700',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 12,
    color: '#E5E7EB',
    fontWeight: '600',
  },
  secondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingVertical: 7,
    paddingHorizontal: 10,
    backgroundColor: '#020617',
  },
  secondaryButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
    fontWeight: '500',
  },
  actionsRow: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 11,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#022C22',
  },
  secondaryCallToAction: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22C55E',
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#022C22',
  },
  secondaryCallToActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#BBF7D0',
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
    padding: 14,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  modalCloseText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  modalSearchInput: {
    marginTop: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  modalTopicRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  modalTopicTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  modalTopicSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
  },
});

export default NewMeetingScreen;