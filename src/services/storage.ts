import AsyncStorage from '@react-native-async-storage/async-storage';
import { demoData } from '../data/mock';
import type { AppData, DiagnosisRecord } from '../types';

const STORAGE_KEY = 'physics-lac-app-data';

async function writeData(data: AppData) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

export async function initializeAppData(): Promise<AppData> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return writeData(demoData);
  }

  try {
    return JSON.parse(raw) as AppData;
  } catch {
    return writeData(demoData);
  }
}

export async function appendDiagnosisRecord(record: DiagnosisRecord): Promise<AppData> {
  const current = await initializeAppData();
  return writeData({
    ...current,
    records: [record, ...current.records],
  });
}

export async function resetDemoData(): Promise<AppData> {
  return writeData(demoData);
}
