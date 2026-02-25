import { View, Text, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from './types';

type Props = BottomTabScreenProps<RootStackParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👤</Text>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your personal information</Text>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Name</Text>
        <Text style={styles.cardValue}>John Doe</Text>
        <Text style={styles.cardLabel}>Email</Text>
        <Text style={styles.cardValue}>john@example.com</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: '#fff' },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 18, color: '#666', marginBottom: 24 },
  card: { backgroundColor: '#f5f5f5', padding: 20, borderRadius: 12, width: '100%', maxWidth: 300 },
  cardLabel: { fontSize: 12, color: '#999', marginBottom: 4 },
  cardValue: { fontSize: 16, fontWeight: '600', marginBottom: 16 },
});
