import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AgeGate({ onConfirm }: { onConfirm: () => void }) {
  return (
    <LinearGradient colors={['#8B5CF6', '#EC4899']} style={styles.container}>
      <Text style={styles.badge}>+18</Text>
      <Text style={styles.title}>Solo para mayores de 18 años</Text>
      <Text style={styles.text}>
        Este juego incluye alcohol y contenido para adultos. Nadie está obligado a cumplir un reto
        ni a beber. Si tomas, no manejes.
      </Text>
      <TouchableOpacity style={styles.button} onPress={onConfirm} accessibilityRole="button">
        <Text style={styles.buttonText}>Tengo 18 años o más</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  badge: { fontSize: 64, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 16 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  text: { fontSize: 16, lineHeight: 24, color: '#FFFFFF', textAlign: 'center', marginBottom: 32 },
  button: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: { color: '#7C3AED', fontSize: 18, fontWeight: 'bold' },
});
