import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Result() {
  const router = useRouter();
  const params = useLocalSearchParams() as { speed?: string };
  const speed = params?.speed ? Number(params.speed) : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Result</Text>
      {speed !== null && !isNaN(speed) ? (
        <Text style={styles.message}>Calculated speed: {speed}</Text>
      ) : (
        <Text style={styles.message}>No result provided.</Text>
      )}
      <Button title="Close" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#444',
    marginBottom: 20,
    textAlign: 'center',
  },
});
