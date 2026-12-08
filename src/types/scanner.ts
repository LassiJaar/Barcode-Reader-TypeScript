import { BarcodeType } from 'expo-camera';

export interface ScannedItem {
  data: string;
  type: BarcodeType | string;
  timestamp: Date;
}