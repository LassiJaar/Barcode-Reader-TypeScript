import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { ScannedItem } from '../types/scanner';

interface ScanResultOverlayProps {
  scanned: boolean;
  scannedItem: ScannedItem | null;
  onReset: () => void;
}

interface Styles {
  buttonContainer: ViewStyle;
  button: ViewStyle;
  text: TextStyle;
  subText: TextStyle;
}

export function ScanResultOverlay({
  scanned,
  scannedItem,
  onReset,
}: ScanResultOverlayProps): React.JSX.Element {
  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        style={styles.button}
        onPress={onReset}
        disabled={!scanned}
      >
        <Text style={styles.text}>
          {scannedItem
            ? `Last scanned: ${scannedItem.data} (${scannedItem.type})`
            : 'Point camera at a code'}
        </Text>
        {scanned && (
          <Text style={styles.subText}>Tap here to scan again</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    width: '100%',
    paddingHorizontal: 24,
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 16,
    borderRadius: 12,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#ddd',
    marginTop: 6,
  },
});