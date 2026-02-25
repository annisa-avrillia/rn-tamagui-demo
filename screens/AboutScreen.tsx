import { View, Text, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from './types';

type Props = BottomTabScreenProps<RootStackParamList, 'About'>;

export default function AboutScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>ℹ️</Text>
      <Text style={styles.title}>About</Text>
      <Text style={styles.subtitle}>Learn about this app</Text>
      <View style={styles.card}>
        <Text style={styles.appName}>RN Tamagui Demo</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.description}>
          A demo app showcasing React Native with Tamagui styling and React Navigation.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: '#fff' },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 18, color: '#666', marginBottom: 24 },
  card: { backgroundColor: '#f5f5f5', padding: 20, borderRadius: 12, width: '100%', maxWidth: 300, alignItems: 'center' },
  appName: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  version: { fontSize: 14, color: '#999', marginBottom: 16 },
  description: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 20 },
});
