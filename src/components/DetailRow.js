import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value == null ? '-' : String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: 12,
  },
  label: {
    color: '#555555',
    fontSize: 13,
    fontWeight: 'bold',
  },
  value: {
    color: '#222222',
    fontSize: 16,
    marginTop: 3,
  },
});
