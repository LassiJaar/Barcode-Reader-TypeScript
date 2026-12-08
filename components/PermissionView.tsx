import { Button, StyleSheet, Text, View } from 'react-native';

interface PermissionViewProps {
  onRequestPermission: () => void;
}

export function PermissionView({ onRequestPermission }: PermissionViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>
        We need your permission to show the camera
      </Text>
      <Button onPress={onRequestPermission} title="Grant permission" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    fontSize: 16,
  },
});