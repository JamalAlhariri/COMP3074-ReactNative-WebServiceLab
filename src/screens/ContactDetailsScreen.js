import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DetailRow from '../components/DetailRow';
import { getUser } from '../api/usersApi';

export default function ContactDetailsScreen({ route }) {
  const { userId } = route.params;
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadContact();
  }, [userId]);

  async function loadContact() {
    setLoading(true);
    setError('');

    try {
      const data = await getUser(userId);
      setContact(data);
    } catch (e) {
      setError('Unable to load this contact.');
    } finally {
      setLoading(false);
    }
  }

  async function openPhone() {
    try {
      await Linking.openURL(`tel:${contact.phone}`);
    } catch (e) {
      Alert.alert('Phone', 'Could not open the Android dialer.');
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#235b93" />
        <Text style={styles.message}>Loading contact...</Text>
      </View>
    );
  }

  if (error || !contact) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>{error || 'Contact not found.'}</Text>
        <Pressable onPress={loadContact} style={styles.button}>
          <Text style={styles.buttonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.name}>{contact.name}</Text>
      <DetailRow label="ID" value={contact.id} />
      <DetailRow label="Username" value={contact.username} />
      <DetailRow label="Email" value={contact.email} />

      <Text style={styles.label}>Phone (tap to dial)</Text>
      <Pressable onPress={openPhone}>
        <Text style={styles.phone}>{contact.phone}</Text>
      </Pressable>

      <DetailRow label="Website" value={contact.website} />

      <Text style={styles.section}>Address</Text>
      <DetailRow label="Street" value={contact.address.street} />
      <DetailRow label="Suite" value={contact.address.suite} />
      <DetailRow label="City" value={contact.address.city} />
      <DetailRow label="Zip code" value={contact.address.zipcode} />
      <DetailRow label="Latitude" value={contact.address.geo.lat} />
      <DetailRow label="Longitude" value={contact.address.geo.lng} />

      <Text style={styles.section}>Company</Text>
      <DetailRow label="Name" value={contact.company.name} />
      <DetailRow label="Catch phrase" value={contact.company.catchPhrase} />
      <DetailRow label="Business" value={contact.company.bs} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 18,
    color: '#222222',
  },
  section: {
    marginTop: 10,
    marginBottom: 12,
    fontSize: 19,
    fontWeight: 'bold',
    color: '#235b93',
  },
  label: {
    color: '#555555',
    fontSize: 13,
    fontWeight: 'bold',
  },
  phone: {
    color: '#235b93',
    fontSize: 16,
    marginTop: 3,
    marginBottom: 12,
    textDecorationLine: 'underline',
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
