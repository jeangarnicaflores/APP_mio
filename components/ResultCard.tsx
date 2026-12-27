import { useEffect, useRef } from 'react';
import { Animated, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GameMode } from '@/data/gameData';

interface ResultCardProps {
  mode: GameMode;
  index: number;
  playerName: string;
  onClose: () => void;
}

/** Se monta solo cuando hay resultado: en web, un Modal a medio cerrar retiene el foco. */
export default function ResultCard({ mode, index, playerName, onClose }: ResultCardProps) {
  const scale = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      tension: 70,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [scale]);

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <LinearGradient colors={mode.theme.button} style={styles.header}>
            <Text style={styles.label}>
              {mode.emoji} {mode.itemLabel} {mode.emoji}
            </Text>
            <Text style={styles.number}>{index + 1}</Text>
          </LinearGradient>
          <View style={styles.body}>
            <Text style={[styles.player, { color: mode.theme.accent }]}>{playerName}</Text>
            <ScrollView style={styles.scroll}>
              <Text style={styles.text}>{mode.items[index]}</Text>
            </ScrollView>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: mode.theme.accent }]}
              onPress={onClose}
              accessibilityRole="button">
              <Text style={styles.buttonText}>Siguiente jugador</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  card: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '90%',
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  header: { alignItems: 'center', paddingTop: 20, paddingBottom: 12 },
  label: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  number: { color: '#FFFFFF', fontSize: 64, lineHeight: 72, fontWeight: '900' },
  body: { flexShrink: 1, padding: 24 },
  player: { fontSize: 22, fontWeight: '900', textAlign: 'center', marginBottom: 12 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  text: { fontSize: 20, lineHeight: 29, color: '#1F2937', textAlign: 'center' },
  button: { marginTop: 24, paddingVertical: 16, borderRadius: 999, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
});
