import {
  BarcodeScanningResult,
  BarcodeType,
  CameraType,
  CameraView,
} from 'expo-camera';
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';

interface ScannerViewProps {
  isScanning: boolean;
  onBarcodeScanned: (result: BarcodeScanningResult) => void;
  barcodeTypes?: BarcodeType[];
  facing?: CameraType;
}

interface Styles {
  camera: ViewStyle;
}

const DEFAULT_BARCODE_TYPES: BarcodeType[] = ['qr', 'ean13', 'ean8', 'code128'];

export function ScannerView({
  isScanning,
  onBarcodeScanned,
  barcodeTypes = DEFAULT_BARCODE_TYPES,
  facing = 'back',
}: ScannerViewProps): React.JSX.Element {
  return (
    <CameraView
      style={styles.camera}
      facing={facing}
      barcodeScannerSettings={{ barcodeTypes }}
      onBarcodeScanned={isScanning ? onBarcodeScanned : undefined}
    />
  );
}

const styles = StyleSheet.create<Styles>({
  camera: {
    flex: 1,
  },
});