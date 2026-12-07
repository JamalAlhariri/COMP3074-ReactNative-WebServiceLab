import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function ContactRow({ user, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomColor: '#dddddd',
    borderBottomWidth: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },
  email: {
    marginTop: 5,
    color: '#555555',
  },
});
