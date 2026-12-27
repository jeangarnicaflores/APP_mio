import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton';
import ResultCard from '@/components/ResultCard';
import SoundButton from '@/components/SoundButton';
import Wheel from '@/components/Wheel';
import { Player, useGame } from '@/context/GameContext';
import { useGameSounds } from '@/context/SoundContext';
import { GameModeId, gameModes } from '@/data/gameData';

export default function GameScreen({ mode: modeId }: { mode: GameModeId }) {
  const mode = gameModes[modeId];
  const { theme } = mode;
  const { players, currentPlayer, currentIndex, round, started, dispatch } = useGame();
  const [result, setResult] = useState<{ index: number; player: Player } | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const { playSpin, playWin } = useGameSounds();
  const { width, height } = useWindowDimensions();

  if (!started || !currentPlayer) {
    return (
      <LinearGradient colors={theme.background} style={[styles.screen, styles.empty]}>
        <Text style={styles.title}>{mode.title}</Text>
        <Text style={styles.subtitle}>Primero registra a los jugadores.</Text>
        <TouchableOpacity style={styles.homeButton} onPress={() => router.replace('/')}>
          <Text style={[styles.homeButtonText, { color: theme.accent }]}>Ir al inicio</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  const closeResult = () => {
    if (!result) return;
    dispatch({ type: 'nextTurn', playerId: result.player.id });
    setResult(null);
  };

  // La ruleta ocupa todo lo que deja libre el resto de la pantalla
  const wheelSize = Math.max(220, Math.min(width - 24, height - 350, 520));
  const upcoming = [...players.slice(currentIndex + 1), ...players.slice(0, currentIndex)];

  return (
    <LinearGradient colors={theme.background} style={styles.screen}>
      <StatusBar hidden />
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <BackButton fallback="/menu" label="Volver al menú" />
          <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
            {mode.title}
          </Text>
          <SoundButton />
        </View>
        <Text style={styles.subtitle}>{mode.subtitle}</Text>
        <Text style={styles.round}>RONDA {round}</Text>

        <View style={styles.wheelArea}>
          <Wheel
            itemCount={mode.items.length}
            size={wheelSize}
            colors={theme.wheel}
            accent={theme.accent}
            disabled={result !== null}
            onStart={() => {
              setIsSpinning(true);
              playSpin();
            }}
            onSpin={(index) => {
              setIsSpinning(false);
              playWin();
              setResult({ index, player: currentPlayer });
            }}
          />
        </View>

        <View style={styles.turn}>
          <Text style={styles.turnLabel}>{isSpinning ? '¡SUERTE!' : 'LE TOCA A'}</Text>
          <View style={styles.turnRow}>
            <View style={[styles.dot, { backgroundColor: currentPlayer.color }]} />
            <Text style={styles.turnName} numberOfLines={1}>
              {currentPlayer.name}
            </Text>
          </View>
        </View>

        <View style={styles.upcoming}>
          {upcoming.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.upcomingContent}>
              <Text style={styles.upcomingLabel}>Después:</Text>
              {upcoming.map((player) => (
                <View key={player.id} style={styles.chip}>
                  <View style={[styles.chipDot, { backgroundColor: player.color }]} />
                  <Text style={styles.chipText}>{player.name}</Text>
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      </SafeAreaView>

      {result && (
        <ResultCard
          mode={mode}
          index={result.index}
          playerName={result.player.name}
          onClose={closeResult}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32 },
  homeButton: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  homeButtonText: { fontSize: 16, fontWeight: '800' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: { flexShrink: 1, flexGrow: 1, color: '#FFFFFF', fontSize: 28, fontWeight: '900', textAlign: 'center' },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 24,
    marginTop: 4,
  },
  round: {
    alignSelf: 'center',
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  wheelArea: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 12 },
  turn: {
    alignSelf: 'center',
    alignItems: 'center',
    maxWidth: '88%',
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  turnLabel: { color: 'rgba(255, 255, 255, 0.85)', fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  turnRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: '#FFFFFF' },
  turnName: { flexShrink: 1, color: '#FFFFFF', fontSize: 26, fontWeight: '900' },
  upcoming: { height: 60, justifyContent: 'center' },
  upcomingContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  upcomingLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 13, fontWeight: '600' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  chipDot: { width: 8, height: 8, borderRadius: 4 },
  chipText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});
