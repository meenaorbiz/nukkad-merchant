import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>N</Text>
          <Text style={styles.brandName}>NUKKAD V2</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Merchant Login</Text>
          <TextInput 
            style={styles.input}
            placeholder="Enter Phone Number"
            placeholderTextColor="#475569"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>GET OTP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020817' },
  inner: { flex: 1, padding: 24, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logoText: { color: '#3b82f6', fontSize: 60, fontWeight: 'bold' },
  brandName: { color: '#f1f5f9', fontSize: 32, fontWeight: '800' },
  formCard: { backgroundColor: '#1e293b', padding: 24, borderRadius: 16 },
  label: { color: '#94a3b8', marginBottom: 16 },
  input: { backgroundColor: '#0f172a', color: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 },
  button: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});