import { BarcodeScanningResult, BarcodeType, CameraView } from 'expo-camera';
import { StyleSheet } from 'react-native';

interface ScannerViewProps {
  isScanning: boolean;
  onBarcodeScanned: (result: BarcodeScanningResult) => void;
  barcodeTypes?: BarcodeType[];
}

export function ScannerView({
  isScanning,
  onBarcodeScanned,
  barcodeTypes = ['qr', 'ean13', 'ean8', 'code128'],
}: ScannerViewProps) {
  return (
    <CameraView
      style={styles.camera}
      facing="back"
      barcodeScannerSettings={{ barcodeTypes }}
      onBarcodeScanned={isScanning ? onBarcodeScanned : undefined}
    />
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});