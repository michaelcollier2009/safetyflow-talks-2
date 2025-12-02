import React, { useMemo, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  GestureResponderEvent,
  TextInput,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import type { RootStackParamList } from '../navigation/RootNavigator';
import { db } from '../../firebaseConfig';

type PhotoMarkupRouteProp = RouteProp<RootStackParamList, 'PhotoMarkup'>;

type Tool = 'SELECT' | 'LINE' | 'RECT' | 'CIRCLE' | 'TEXT';
type MarkupType = 'LINE' | 'RECT' | 'CIRCLE' | 'TEXT';

interface BaseMarkup {
  id: string;
  type: MarkupType;
  x: number;
  y: number;
}

interface LineMarkup extends BaseMarkup {
  type: 'LINE';
  endX: number;
  endY: number;
}

interface RectMarkup extends BaseMarkup {
  type: 'RECT';
  width: number;
  height: number;
}

interface CircleMarkup extends BaseMarkup {
  type: 'CIRCLE';
  radius: number;
}

interface TextMarkup extends BaseMarkup {
  type: 'TEXT';
  text: string;
}

type Markup = LineMarkup | RectMarkup | CircleMarkup | TextMarkup;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PhotoMarkupScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<PhotoMarkupRouteProp>();

  const { unitId, auditId, categoryId, categoryTitle, photoUri } =
    route.params;

  const [tool, setTool] = useState<Tool>('SELECT');
  const [markups, setMarkups] = useState<Markup[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragLast = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [pendingLineStart, setPendingLineStart] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const [textDraft, setTextDraft] = useState<string>('NOTE');

  const overlayRef = useRef<View | null>(null);

  const selectedMarkup = useMemo(
    () => markups.find((m) => m.id === selectedId) || null,
    [markups, selectedId],
  );

  const createId = () =>
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  const handleOverlayPress = (e: GestureResponderEvent) => {
    if (!photoUri) return;
    if (draggingId) return;

    const { locationX, locationY } = e.nativeEvent;

    if (tool === 'LINE') {
      if (!pendingLineStart) {
        // First tap: set start point
        setPendingLineStart({ x: locationX, y: locationY });
        return;
      }
      // Second tap: finish line
      const id = createId();
      const line: LineMarkup = {
        id,
        type: 'LINE',
        x: pendingLineStart.x,
        y: pendingLineStart.y,
        endX: locationX,
        endY: locationY,
      };
      setMarkups((prev) => [...prev, line]);
      setSelectedId(id);
      setPendingLineStart(null);
      return;
    }

    if (tool === 'RECT') {
      const id = createId();
      const rect: RectMarkup = {
        id,
        type: 'RECT',
        x: locationX,
        y: locationY,
        width: 140,
        height: 80,
      };
      setMarkups((prev) => [...prev, rect]);
      setSelectedId(id);
      return;
    }

    if (tool === 'CIRCLE') {
      const id = createId();
      const circle: CircleMarkup = {
        id,
        type: 'CIRCLE',
        x: locationX,
        y: locationY,
        radius: 60,
      };
      setMarkups((prev) => [...prev, circle]);
      setSelectedId(id);
      return;
    }

    if (tool === 'TEXT') {
      const id = createId();
      const textMarkup: TextMarkup = {
        id,
        type: 'TEXT',
        x: locationX,
        y: locationY,
        text: textDraft.trim() || 'NOTE',
      };
      setMarkups((prev) => [...prev, textMarkup]);
      setSelectedId(id);
      return;
    }

    if (tool === 'SELECT') {
      setSelectedId(null);
    }
  };

  const clearPendingLineIfNeeded = (nextTool: Tool) => {
    if (nextTool !== 'LINE' && pendingLineStart) {
      setPendingLineStart(null);
    }
  };

  const updateMarkupPosition = (id: string, dx: number, dy: number) => {
    setMarkups((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (m.type === 'LINE') {
          const lm = m as LineMarkup;
          return {
            ...lm,
            x: lm.x + dx,
            y: lm.y + dy,
            endX: lm.endX + dx,
            endY: lm.endY + dy,
          };
        }
        if (m.type === 'RECT') {
          const rm = m as RectMarkup;
          return {
            ...rm,
            x: rm.x + dx,
            y: rm.y + dy,
          };
        }
        if (m.type === 'CIRCLE') {
          const cm = m as CircleMarkup;
          return {
            ...cm,
            x: cm.x + dx,
            y: cm.y + dy,
          };
        }
        if (m.type === 'TEXT') {
          const tm = m as TextMarkup;
          return {
            ...tm,
            x: tm.x + dx,
            y: tm.y + dy,
          };
        }
        return m;
      }),
    );
  };

  const startDrag = (id: string, e: GestureResponderEvent) => {
    setSelectedId(id);
    setDraggingId(id);
    dragLast.current = {
      x: e.nativeEvent.pageX,
      y: e.nativeEvent.pageY,
    };
  };

  const moveDrag = (id: string, e: GestureResponderEvent) => {
    if (draggingId !== id) return;
    const { pageX, pageY } = e.nativeEvent;
    const dx = pageX - dragLast.current.x;
    const dy = pageY - dragLast.current.y;
    dragLast.current = { x: pageX, y: pageY };
    updateMarkupPosition(id, dx, dy);
  };

  const endDrag = () => {
    setDraggingId(null);
  };

  const changeLineLength = (delta: number) => {
    if (!selectedMarkup || selectedMarkup.type !== 'LINE') return;
    const targetId = selectedMarkup.id;
    setMarkups((prev) =>
      prev.map((m) => {
        if (m.id !== targetId || m.type !== 'LINE') return m;
        const lm = m as LineMarkup;
        const dx = lm.endX - lm.x;
        const dy = lm.endY - lm.y;
        const length = Math.sqrt(dx * dx + dy * dy) || 1;
        const unitX = dx / length;
        const unitY = dy / length;
        const newLength = Math.max(20, Math.min(800, length + delta));
        return {
          ...lm,
          endX: lm.x + unitX * newLength,
          endY: lm.y + unitY * newLength,
        };
      }),
    );
  };

  const changeRectSize = (deltaW: number, deltaH: number) => {
    if (!selectedMarkup || selectedMarkup.type !== 'RECT') return;
    const targetId = selectedMarkup.id;
    setMarkups((prev) =>
      prev.map((m) => {
        if (m.id !== targetId || m.type !== 'RECT') return m;
        const rm = m as RectMarkup;
        const nextWidth = Math.max(20, Math.min(800, rm.width + deltaW));
        const nextHeight = Math.max(20, Math.min(800, rm.height + deltaH));
        return { ...rm, width: nextWidth, height: nextHeight };
      }),
    );
  };

  const changeCircleSize = (delta: number) => {
    if (!selectedMarkup || selectedMarkup.type !== 'CIRCLE') return;
    const targetId = selectedMarkup.id;
    setMarkups((prev) =>
      prev.map((m) => {
        if (m.id !== targetId || m.type !== 'CIRCLE') return m;
        const cm = m as CircleMarkup;
        const nextRadius = Math.max(20, Math.min(260, cm.radius + delta));
        return { ...cm, radius: nextRadius };
      }),
    );
  };

  const updateTextMarkup = (value: string) => {
    setTextDraft(value);
    if (!selectedMarkup || selectedMarkup.type !== 'TEXT') return;
    const targetId = selectedMarkup.id;
    setMarkups((prev) =>
      prev.map((m) => {
        if (m.id !== targetId || m.type !== 'TEXT') return m;
        const tm = m as TextMarkup;
        return { ...tm, text: value };
      }),
    );
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setMarkups((prev) => prev.filter((m) => m.id !== selectedId));
    setSelectedId(null);
  };

  const handleDone = async () => {
    try {
      if (auditId && categoryId && photoUri) {
        await addDoc(collection(db, 'weeklyAuditPhotos'), {
          auditId,
          categoryId,
          categoryTitle: categoryTitle || '',
          unitId: unitId || null,
          photoUri,
          markups,
          createdAt: serverTimestamp(),
        });
      }
      Alert.alert('SafetyFlow', 'Markup saved to this category.');
    } catch (err) {
      console.error('photo markup save error:', err);
      Alert.alert(
        'SafetyFlow',
        'Could not save markup. Check your connection or Firestore rules.',
      );
    } finally {
      navigation.goBack();
    }
  };

  const renderLine = (m: LineMarkup) => {
    const isSelected = m.id === selectedId;
    const dx = m.endX - m.x;
    const dy = m.endY - m.y;
    const length = Math.sqrt(dx * dx + dy * dy) || 1;
    const angleRad = Math.atan2(dy, dx);

    return (
      <View
        key={m.id}
        style={[
          styles.lineContainer,
          {
            left: m.x,
            top: m.y,
            width: length,
            transform: [{ rotateZ: `${angleRad}rad` }],
            borderBottomColor: isSelected ? '#EF4444' : '#DC2626',
          },
        ]}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => startDrag(m.id, e)}
        onResponderMove={(e) => moveDrag(m.id, e)}
        onResponderRelease={endDrag}
        onResponderTerminate={endDrag}
      />
    );
  };

  const renderRect = (m: RectMarkup) => {
    const isSelected = m.id === selectedId;
    return (
      <View
        key={m.id}
        style={[
          styles.rectContainer,
          {
            left: m.x,
            top: m.y,
            width: m.width,
            height: m.height,
            borderColor: isSelected ? '#EF4444' : '#DC2626',
          },
        ]}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => startDrag(m.id, e)}
        onResponderMove={(e) => moveDrag(m.id, e)}
        onResponderRelease={endDrag}
        onResponderTerminate={endDrag}
      />
    );
  };

  const renderCircle = (m: CircleMarkup) => {
    const isSelected = m.id === selectedId;
    return (
      <View
        key={m.id}
        style={[
          styles.circleContainer,
          {
            left: m.x - m.radius,
            top: m.y - m.radius,
            width: m.radius * 2,
            height: m.radius * 2,
            borderColor: isSelected ? '#EF4444' : '#DC2626',
          },
        ]}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => startDrag(m.id, e)}
        onResponderMove={(e) => moveDrag(m.id, e)}
        onResponderRelease={endDrag}
        onResponderTerminate={endDrag}
      />
    );
  };

  const renderText = (m: TextMarkup) => {
    const isSelected = m.id === selectedId;
    return (
      <View
        key={m.id}
        style={[
          styles.textContainer,
          {
            left: m.x,
            top: m.y,
            borderColor: isSelected ? '#EF4444' : 'transparent',
          },
        ]}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => startDrag(m.id, e)}
        onResponderMove={(e) => moveDrag(m.id, e)}
        onResponderRelease={endDrag}
        onResponderTerminate={endDrag}
      >
        <Text style={styles.textLabel}>{m.text}</Text>
      </View>
    );
  };

  const renderMarkups = () => {
    return markups.map((m) => {
      if (m.type === 'LINE') return renderLine(m as LineMarkup);
      if (m.type === 'RECT') return renderRect(m as RectMarkup);
      if (m.type === 'CIRCLE') return renderCircle(m as CircleMarkup);
      if (m.type === 'TEXT') return renderText(m as TextMarkup);
      return null;
    });
  };

  if (!photoUri) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.errorText}>No photo provided for markup.</Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.primaryButtonText}>Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const selectedIsText = selectedMarkup?.type === 'TEXT';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Photo markup</Text>
          <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
            <Text style={styles.doneButtonText}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.toolsRow}>
          <ToolButton
            label="Select"
            active={tool === 'SELECT'}
            onPress={() => {
              clearPendingLineIfNeeded('SELECT');
              setTool('SELECT');
            }}
          />
          <ToolButton
            label="Line"
            active={tool === 'LINE'}
            onPress={() => {
              clearPendingLineIfNeeded('LINE');
              setTool('LINE');
            }}
          />
          <ToolButton
            label="Box"
            active={tool === 'RECT'}
            onPress={() => {
              clearPendingLineIfNeeded('RECT');
              setTool('RECT');
            }}
          />
          <ToolButton
            label="Circle"
            active={tool === 'CIRCLE'}
            onPress={() => {
              clearPendingLineIfNeeded('CIRCLE');
              setTool('CIRCLE');
            }}
          />
          <ToolButton
            label="Text"
            active={tool === 'TEXT'}
            onPress={() => {
              clearPendingLineIfNeeded('TEXT');
              setTool('TEXT');
            }}
          />
        </View>

        <View
          ref={overlayRef}
          style={styles.photoContainer}
          onStartShouldSetResponder={() => true}
          onResponderRelease={handleOverlayPress}
        >
          <Image
            source={{ uri: photoUri }}
            style={styles.photo}
            resizeMode="contain"
          />
          <View pointerEvents="box-none" style={styles.overlay}>
            {renderMarkups()}
          </View>
        </View>

        <View style={styles.bottomBar}>
          <View style={{ flex: 1 }}>
            {selectedMarkup ? (
              <>
                <Text style={styles.selectedText}>
                  Selected: {selectedMarkup.type}
                </Text>
                {tool === 'LINE' && pendingLineStart && (
                  <Text style={styles.selectedSubText}>
                    Tap again to set end of line.
                  </Text>
                )}
              </>
            ) : (
              <>
                <Text style={styles.selectedText}>
                  Tap a tool, then tap on the photo to add markup.
                </Text>
                {tool === 'LINE' && (
                  <Text style={styles.selectedSubText}>
                    Line: first tap = start, second tap = end.
                  </Text>
                )}
              </>
            )}
          </View>

          {selectedMarkup?.type === 'LINE' && (
            <View style={styles.sizeControlsRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeLineLength(-20)}
              >
                <Text style={styles.secondaryButtonText}>Length -</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeLineLength(20)}
              >
                <Text style={styles.secondaryButtonText}>Length +</Text>
              </TouchableOpacity>
            </View>
          )}

          {selectedMarkup?.type === 'RECT' && (
            <View style={styles.sizeControlsRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeRectSize(-20, 0)}
              >
                <Text style={styles.secondaryButtonText}>W -</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeRectSize(20, 0)}
              >
                <Text style={styles.secondaryButtonText}>W +</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeRectSize(0, -20)}
              >
                <Text style={styles.secondaryButtonText}>H -</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeRectSize(0, 20)}
              >
                <Text style={styles.secondaryButtonText}>H +</Text>
              </TouchableOpacity>
            </View>
          )}

          {selectedMarkup?.type === 'CIRCLE' && (
            <View style={styles.sizeControlsRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeCircleSize(-10)}
              >
                <Text style={styles.secondaryButtonText}>Size -</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => changeCircleSize(10)}
              >
                <Text style={styles.secondaryButtonText}>Size +</Text>
              </TouchableOpacity>
            </View>
          )}

          {selectedIsText && (
            <View style={styles.textEditor}>
              <TextInput
                value={textDraft}
                onChangeText={updateTextMarkup}
                placeholder="Note text"
                placeholderTextColor="#6B7280"
                style={styles.textEditorInput}
              />
            </View>
          )}

          {selectedMarkup && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={deleteSelected}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

interface ToolButtonProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

const ToolButton: React.FC<ToolButtonProps> = ({ label, active, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.toolButton, active && styles.toolButtonActive]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.toolButtonText,
          active && styles.toolButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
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
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  backButtonText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  doneButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#22C55E',
  },
  doneButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#022C22',
  },
  toolsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  toolButton: {
    flex: 1,
    marginHorizontal: 2,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    alignItems: 'center',
    backgroundColor: '#020617',
  },
  toolButtonActive: {
    backgroundColor: '#111827',
    borderColor: '#DC2626',
  },
  toolButtonText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  toolButtonTextActive: {
    color: '#F9FAFB',
    fontWeight: '600',
  },
  photoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
    borderRadius: 12,
    overflow: 'hidden',
  },
  photo: {
    width: SCREEN_WIDTH - 32,
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  lineContainer: {
    position: 'absolute',
    borderBottomWidth: 2,
  },
  rectContainer: {
    position: 'absolute',
    borderWidth: 2,
  },
  circleContainer: {
    position: 'absolute',
    borderWidth: 2,
    borderRadius: 9999,
  },
  textContainer: {
    position: 'absolute',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    backgroundColor: 'rgba(15,23,42,0.8)',
  },
  textLabel: {
    fontSize: 11,
    color: '#FCA5A5',
    fontWeight: '600',
  },
  bottomBar: {
    marginTop: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#020617',
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  selectedSubText: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  sizeControlsRow: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  secondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 4,
  },
  secondaryButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  textEditor: {
    marginLeft: 8,
    flex: 0.9,
  },
  textEditorInput: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 11,
    color: '#F9FAFB',
    backgroundColor: '#020617',
  },
  deleteButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7F1D1D',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginLeft: 6,
    backgroundColor: '#111827',
  },
  deleteButtonText: {
    fontSize: 11,
    color: '#FCA5A5',
    fontWeight: '600',
  },
  errorText: {
    fontSize: 13,
    color: '#F97373',
    marginBottom: 12,
  },
  primaryButton: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  primaryButtonText: {
    fontSize: 13,
    color: '#E5E7EB',
  },
});

export default PhotoMarkupScreen;
