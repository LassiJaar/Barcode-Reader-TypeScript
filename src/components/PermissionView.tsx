import { PermissionResponse } from 'expo-camera';
import React from 'react';
import { Button, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';

interface PermissionViewProps {
  onRequestPermission: () => Promise<PermissionResponse>;
}

interface Styles {
  container: ViewStyle;
  message: TextStyle;
}

export function PermissionView({
  onRequestPermission,
}: PermissionViewProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>
        We need your permission to show the camera
      </Text>
      <Button onPress={() => void onRequestPermission()} title="Grant permission" />
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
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