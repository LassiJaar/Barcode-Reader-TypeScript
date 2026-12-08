import { BarcodeScanningResult, useCameraPermissions } from 'expo-camera';
import React, { useState } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { PermissionView } from './src/components/PermissionView';
import { ScannerView } from './src/components/ScannerView';
import { ScanResultOverlay } from './src/components/ScanResultOverlay';
import { ScannedItem } from './src/types/scanner';

interface Styles {
  container: ViewStyle;
}

export default function App(): React.JSX.Element {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false);
  const [scannedItem, setScannedItem] = useState<ScannedItem | null>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return <PermissionView onRequestPermission={requestPermission} />;
  }

  const handleBarcodeScanned = ({ type, data }: BarcodeScanningResult): void => {
    setScanned(true);
    setScannedItem({
      data,
      type,
      timestamp: new Date(),
    });
  };

  const handleReset = (): void => {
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
        scannedItem={scannedItem}
        onReset={handleReset}
      />
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});