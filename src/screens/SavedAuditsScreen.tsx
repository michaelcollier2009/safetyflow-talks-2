import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDoc,
  doc,
  getDocs,
} from 'firebase/firestore';
import * as Print from 'expo-print';
import { shareAsync } from 'expo-sharing';

import { db } from '../../firebaseConfig';
import type { RootStackParamList } from '../navigation/RootNavigator';

type SavedAuditsRoute = RouteProp<RootStackParamList, 'SavedAudits'>;

interface WeeklyAuditItem {
  id: string;
  unitId: string | null;
  unitName: string | null;
  auditDate: string | null;
  inspectorName: string | null;
  supervisorName: string | null;
  openFindings: number;
  totalFindings: number;
  createdAt: Date | null;
}

interface PhotoAttachment {
  categoryId?: string;
  categoryTitle?: string;
  unitId?: string | null;
  photoUri?: string;
}

const SavedAuditsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<SavedAuditsRoute>();
  const params = route.params || {};

  const unitId = params.unitId || null;
  const unitNameParam = params.unitName || null;

  const [audits, setAudits] = useState<WeeklyAuditItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [exportingId, setExportingId] = useState<string | null>(null);

  useEffect(() => {
    let qRef;
    if (unitId) {
      qRef = query(
        collection(db, 'weeklyAudits'),
        where('unitId', '==', unitId),
        orderBy('createdAt', 'desc'),
      );
    } else {
      qRef = query(
        collection(db, 'weeklyAudits'),
        orderBy('createdAt', 'desc'),
      );
    }

    const unsub = onSnapshot(
      qRef,
      (snap) => {
        const next: WeeklyAuditItem[] = snap.docs.map((d) => {
          const data: any = d.data();
          const categories: any[] = Array.isArray(data.categories)
            ? data.categories
            : [];

          const totalFindings = categories.length;
          const openFindings = categories.filter(
            (c) => c && c.status === 'FIX',
          ).length;

          let createdAt: Date | null = null;
          if (data.createdAt && typeof data.createdAt.toDate === 'function') {
            createdAt = data.createdAt.toDate() as Date;
          }

          return {
            id: d.id,
            unitId: data.unitId ?? null,
            unitName: data.unitName ?? null,
            auditDate: data.auditDate ?? null,
            inspectorName: data.inspectorName ?? null,
            supervisorName: data.supervisorName ?? null,
            openFindings,
            totalFindings,
            createdAt,
          };
        });

        setAudits(next);
        setLoading(false);
      },
      (err) => {
        console.error('saved audits snapshot error:', err);
        setLoading(false);
      },
    );

    return () => unsub();
  }, [unitId]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Units');
    }
  };

  const buildHtmlForAudit = (
    item: WeeklyAuditItem,
    fullData: any | null,
    photos: PhotoAttachment[],
  ): string => {
    const unitName = fullData?.unitName || item.unitName || unitNameParam || '';
    const auditDate = fullData?.auditDate || item.auditDate || '';
    const inspectorName = fullData?.inspectorName || item.inspectorName || '';
    const supervisorName =
      fullData?.supervisorName || item.supervisorName || '';

    const categories: any[] = Array.isArray(fullData?.categories)
      ? fullData.categories
      : [];

    const rowsHtml = categories
      .map((cat) => {
        const status = cat.status || '';
        const initials = cat.initials || '';
        const notes = (cat.notes || '').toString().replace(/\n/g, '<br />');
        const title = cat.title || '';
        const description = cat.description || '';

        return `
        <tr>
          <td style="padding:6px 8px;border:1px solid #e5e7eb;">
            <div style="font-weight:600;font-size:12px;color:#111827;">${title}</div>
            ${
              description
                ? `<div style="font-size:11px;color:#6b7280;margin-top:2px;">${description}</div>`
                : ''
            }
          </td>
          <td style="padding:6px 8px;border:1px solid #e5e7eb;font-size:12px;text-align:center;">${status}</td>
          <td style="padding:6px 8px;border:1px solid #e5e7eb;font-size:12px;text-align:center;">${initials}</td>
          <td style="padding:6px 8px;border:1px solid #e5e7eb;font-size:12px;">${notes}</td>
        </tr>
      `;
      })
      .join('');

    const summaryOpen = item.openFindings ?? 0;
    const summaryTotal = item.totalFindings ?? 0;

    const photosByCategory: Record<string, number> = {};
    photos.forEach((p) => {
      const key = p.categoryTitle || p.categoryId || 'Uncategorized';
      photosByCategory[key] = (photosByCategory[key] || 0) + 1;
    });

    const photoSectionHtml =
      photos.length > 0
        ? `
      <h2 style="font-size:14px;margin:20px 0 8px 0;">Photo attachments</h2>
      <table style="border-collapse:collapse;width:100%;font-size:12px;">
        <thead>
          <tr>
            <th style="text-align:left;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Category</th>
            <th style="text-align:center;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Number of photos</th>
          </tr>
        </thead>
        <tbody>
          ${Object.keys(photosByCategory)
            .map((catKey) => {
              const count = photosByCategory[catKey] || 0;
              return `
              <tr>
                <td style="padding:6px 8px;border:1px solid #e5e7eb;font-size:12px;">${catKey}</td>
                <td style="padding:6px 8px;border:1px solid #e5e7eb;font-size:12px;text-align:center;">${count}</td>
              </tr>
            `;
            })
            .join('')}
        </tbody>
      </table>
    `
        : '';

    return `
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Weekly Safety Audit</title>
      </head>
      <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;padding:24px;background-color:#f9fafb;color:#111827;">
        <h1 style="font-size:20px;margin:0 0 4px 0;">Weekly Safety Audit</h1>
        <div style="font-size:12px;color:#4b5563;margin-bottom:16px;">
          Project: <strong>${unitName}</strong><br/>
          Date: <strong>${auditDate}</strong><br/>
          Supervisor/Manager: <strong>${supervisorName || '-'}</strong><br/>
          Inspector: <strong>${inspectorName || '-'}</strong><br/>
          Open FIX items: <strong>${summaryOpen}</strong> of <strong>${summaryTotal}</strong> categories
        </div>

        <h2 style="font-size:14px;margin:16px 0 8px 0;">Category summary</h2>
        <table style="border-collapse:collapse;width:100%;font-size:12px;">
          <thead>
            <tr>
              <th style="text-align:left;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Category</th>
              <th style="text-align:center;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Status</th>
              <th style="text-align:center;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Initials</th>
              <th style="text-align:left;padding:6px 8px;border:1px solid #e5e7eb;background-color:#f3f4f6;font-size:12px;">Notes</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        ${photoSectionHtml}

        <div style="font-size:11px;color:#6b7280;margin-top:16px;">
          Generated from SafetyFlow weekly audit.
        </div>
      </body>
    </html>
  `;
  };

  const handleExportPdf = async (item: WeeklyAuditItem) => {
    try {
      setExportingId(item.id);

      const ref = doc(db, 'weeklyAudits', item.id);
      const snap = await getDoc(ref);
      const fullData = snap.exists() ? snap.data() : null;

      const photosSnap = await getDocs(
        query(
          collection(db, 'weeklyAuditPhotos'),
          where('auditId', '==', item.id),
        ),
      );
      const photos: PhotoAttachment[] = photosSnap.docs.map((d) => {
        const data: any = d.data();
        return {
          categoryId: data.categoryId,
          categoryTitle: data.categoryTitle,
          unitId: data.unitId ?? null,
          photoUri: data.photoUri,
        };
      });

      const html = buildHtmlForAudit(item, fullData, photos);

      const file = await Print.printToFileAsync({ html });

      await shareAsync(file.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share weekly safety audit PDF',
      });
    } catch (err) {
      console.error('export pdf error', err);
    } finally {
      setExportingId(null);
    }
  };

  const renderItem = ({ item }: { item: WeeklyAuditItem }) => {
    const created =
      item.createdAt instanceof Date
        ? item.createdAt.toLocaleString()
        : '';
    const projectName = item.unitName || unitNameParam || 'Project';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{projectName}</Text>
            <Text style={styles.cardSubtitle}>
              {item.auditDate || 'No date'} • {item.inspectorName || 'No inspector'}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.exportButton}
            onPress={() => handleExportPdf(item)}
            disabled={exportingId === item.id}
          >
            {exportingId === item.id ? (
              <ActivityIndicator size="small" color="#022C22" />
            ) : (
              <>
                <Ionicons
                  name="document-outline"
                  size={14}
                  color="#022C22"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.exportButtonText}>PDF</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            Open FIX: {item.openFindings} of {item.totalFindings}
          </Text>
          {created ? (
            <Text style={styles.metaTextSecondary}>{created}</Text>
          ) : null}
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
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.screenTitle}>Saved weekly audits</Text>
          </View>

          <View style={{ width: 80 }} />
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="#E5E7EB" />
            <Text style={styles.loadingText}>Loading audits…</Text>
          </View>
        ) : audits.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No weekly audits saved yet.
            </Text>
          </View>
        ) : (
          <FlatList
            data={audits}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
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
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  exportButton: {
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  exportButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#022C22',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  metaText: {
    fontSize: 11,
    color: '#F97316',
  },
  metaTextSecondary: {
    fontSize: 11,
    color: '#9CA3AF',
  },
});

export default SavedAuditsScreen;
