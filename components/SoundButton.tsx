import { StyleSheet, TouchableOpacity } from 'react-native';
import { Volume2, VolumeX } from 'lucide-react-native';
import { useSound } from '@/context/SoundContext';

export default function SoundButton() {
  const { muted, toggleMuted } = useSound();
  const Icon = muted ? VolumeX : Volume2;

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={toggleMuted}
      accessibilityRole="button"
      accessibilityLabel={muted ? 'Activar sonido' : 'Silenciar'}>
      <Icon size={24} color="#FFFFFF" strokeWidth={2.5} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 27, 75, 0.45)',
  },
});
