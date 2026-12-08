import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ScanResultOverlayProps {
  scanned: boolean;
  scannedData: string | null;
  onReset: () => void;
}

export function ScanResultOverlay({
  scanned,
  scannedData,
  onReset,
}: ScanResultOverlayProps) {
  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        style={styles.button}
        onPress={onReset}
        disabled={!scanned}
      >
        <Text style={styles.text}>
          {scannedData ? `Last scanned: ${scannedData}` : 'Point camera at a code'}
        </Text>
        {scanned && (
          <Text style={styles.subText}>Tap here to scan again</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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