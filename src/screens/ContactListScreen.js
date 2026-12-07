import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ContactRow from '../components/ContactRow';
import { getUsers } from '../api/usersApi';

export default function ContactListScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    setLoading(true);
    setError('');

    try {
      const data = await getUsers();
      setContacts(data);
    } catch (e) {
      setError('Unable to load contacts. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#235b93" />
        <Text style={styles.message}>Loading contacts...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error}</Text>
        <Pressable onPress={loadContacts} style={styles.button}>
          <Text style={styles.buttonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={contacts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ContactRow
          user={item}
          onPress={() => navigation.navigate('Details', { userId: item.id })}
        />
      )}
      ListEmptyComponent={<Text style={styles.message}>No contacts found.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  message: {
    marginTop: 12,
    fontSize: 15,
    textAlign: 'center',
    color: '#333333',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#235b93',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
