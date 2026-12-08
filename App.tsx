import { BarcodeScanningResult, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PermissionView } from './components/PermissionView';
import { ScannerView } from './components/ScannerView';
import { ScanResultOverlay } from './components/ScanResultOverlay';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState<string | null>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return <PermissionView onRequestPermission={requestPermission} />;
  }

  const handleBarcodeScanned = ({ type, data }: BarcodeScanningResult) => {
    setScanned(true);
    setScannedData(`${data} (${type})`);
  };

  const handleReset = () => {
    setScanned(false);
  };

  return (
    <View style={styles.container}>
      <ScannerView
        isScanning={!scanned}
        onBarcodeScanned={handleBarcodeScanned}
      />
      <ScanResultOverlay
        scanned={scanned}
        scannedData={scannedData}
        onReset={handleReset}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});