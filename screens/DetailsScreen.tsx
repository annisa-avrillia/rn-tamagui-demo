import { View, Text, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from './types';

type Props = BottomTabScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📋</Text>
      <Text style={styles.title}>Details</Text>
      <Text style={styles.subtitle}>View more information</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>App Statistics</Text>
        <View style={styles.stat}>
          <Text style={styles.statValue}>1,234</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>567</Text>
          <Text style={styles.statLabel}>Active Today</Text>
        </View>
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
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 16, textAlign: 'center' },
  stat: { alignItems: 'center', paddingVertical: 12 },
  statValue: { fontSize: 32, fontWeight: 'bold', color: '#007AFF' },
  statLabel: { fontSize: 14, color: '#666' },
});
