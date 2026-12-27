import { StyleSheet, TouchableOpacity } from 'react-native';
import { Href, router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

/** Vuelve atrás; si se entró directo a la pantalla, va a `fallback`. */
export default function BackButton({ fallback, label }: { fallback: Href; label: string }) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback))}
      accessibilityRole="button"
      accessibilityLabel={label}>
      <ArrowLeft size={24} color="#FFFFFF" strokeWidth={3} />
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
