import type { Firestore } from 'firebase/firestore';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import type { SafetyFocus, TrainingTemplate } from '../data/trainings';

export interface WeeklySafetyMeetingCreateInput {
  db: Firestore;

  unitId: string;
  unitName?: string;
  unitType?: string;
  jobNumber?: string | null;
  jobAddress?: string | null;
  jobContactName?: string | null;
  jobContactPhone?: string | null;

  meetingDate: string; // YYYY-MM-DD
  leaderName: string;

  weather?: string | null;
  location?: string | null;
  notes?: string | null;

  safetyFocus: SafetyFocus;
  primaryTraining: TrainingTemplate;
  secondaryTraining?: TrainingTemplate | null;
}

/**
 * Create a weekly safety training meeting header in Firestore.
 * Returns the new meeting document ID (which we can treat as "meetingKey" later).
 */
export const createWeeklySafetyMeeting = async (
  input: WeeklySafetyMeetingCreateInput,
): Promise<string> => {
  const {
    db,
    unitId,
    unitName,
    unitType,
    jobNumber,
    jobAddress,
    jobContactName,
    jobContactPhone,
    meetingDate,
    leaderName,
    weather,
    location,
    notes,
    safetyFocus,
    primaryTraining,
    secondaryTraining,
  } = input;

  const meetingsRef = collection(db, 'meetings');

  const docRef = await addDoc(meetingsRef, {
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
    secondaryTrainingId: secondaryTraining?.id ?? null,
    secondaryTrainingTitle: secondaryTraining?.fullTitle ?? null,
    safetyFocus,

    weather: weather || null,
    location: location?.trim() || null,
    notes: notes?.trim() || null,

    createdAt: serverTimestamp(),
  });

  return docRef.id;
};
