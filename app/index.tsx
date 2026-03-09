import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
  const router = useRouter()
  const [distanceText, setDistanceText] = useState('')
  const [timeText, setTimeText] = useState('')

  const calculateAndOpenResult = () => {
    const distance = parseFloat(distanceText || '0')
    const time = parseFloat(timeText || '0')

    if (!isFinite(distance) || !isFinite(time)) {
      Alert.alert('Invalid input', 'Please enter valid numbers for distance and time.')
      return
    }
    if (time <= 0) {
      Alert.alert('Invalid time', 'Time must be greater than zero.')
      return
    }

    const speed = distance / time

  // Navigate to the result page and pass speed as a query param
  router.push(`/result?speed=${encodeURIComponent(String(speed))}`)
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>

          <Text style={styles.label}>Distance</Text>
          <TextInput
            keyboardType='numeric'
            placeholder='e.g. 20'
            style={styles.input}
            value={distanceText}
            onChangeText={setDistanceText}
          />

          <Text style={styles.label}>Time</Text>
          <TextInput
            keyboardType='numeric'
            placeholder='e.g. 2'
            style={styles.input}
            value={timeText}
            onChangeText={setTimeText}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={calculateAndOpenResult}
          >
            <Text style={styles.buttonText}>Calculate</Text>
          </TouchableOpacity>

        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  label: { marginTop: 12, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: 'grey', height: 50, borderRadius: 10, paddingHorizontal: 10 },
  button: { backgroundColor: 'blue', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  buttonText: { color: 'white', fontWeight: '600' },
})