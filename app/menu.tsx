import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Beer, Flame, Sparkles } from 'lucide-react-native';
import BackButton from '@/components/BackButton';
import Logo from '@/components/Logo';
import SoundButton from '@/components/SoundButton';
import { brandGradient } from '@/constants/brand';
import { useGame } from '@/context/GameContext';
import { gameModes } from '@/data/gameData';

const options = [
  { mode: gameModes.trivia, route: '/trivia', Icon: Sparkles },
  { mode: gameModes.challenge, route: '/challenge', Icon: Beer },
  { mode: gameModes.adventure, route: '/adventure', Icon: Flame },
] as const;

export default function MenuScreen() {
  const { currentPlayer, started } = useGame();

  return (
    <LinearGradient {...brandGradient} style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <BackButton fallback="/" label="Volver a los jugadores" />
          {started && currentPlayer && (
            <View style={styles.turn}>
              <Text style={styles.turnText} numberOfLines={1}>
                Le toca a <Text style={styles.turnName}>{currentPlayer.name}</Text>
              </Text>
            </View>
          )}
          <SoundButton />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Logo />
          <View style={styles.options}>
            {options.map(({ mode, route, Icon }) => (
              <TouchableOpacity
                key={mode.id}
                style={styles.shadow}
                activeOpacity={0.85}
                onPress={() => router.push(route)}
                accessibilityRole="button"
                accessibilityLabel={`Jugar ${mode.title}`}>
                <LinearGradient
                  colors={mode.theme.button}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.option}>
                  <View style={styles.watermark}>
                    <Icon size={130} color="rgba(255, 255, 255, 0.18)" />
                  </View>
                  <View style={styles.icon}>
                    <Icon size={32} color="#FFFFFF" strokeWidth={2.5} />
                  </View>
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>{mode.title}</Text>
                    <Text style={styles.optionTagline}>{mode.tagline}</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  turn: {
    flexShrink: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(30, 27, 75, 0.45)',
  },
  turnText: { color: '#FFFFFF', fontSize: 14 },
  turnName: { fontWeight: '900' },
  content: { flexGrow: 1, justifyContent: 'space-evenly', paddingHorizontal: 20, paddingBottom: 16, gap: 12 },
  options: { width: '100%', maxWidth: 460, alignSelf: 'center', gap: 14 },
  shadow: {
    borderRadius: 32,
    elevation: 10,
    backgroundColor: '#1E1B4B',
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 104,
    paddingHorizontal: 20,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    overflow: 'hidden',
  },
  watermark: { position: 'absolute', right: -20, top: -10, transform: [{ rotate: '-12deg' }] },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  optionText: { flex: 1 },
  optionTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '900' },
  optionTagline: { color: 'rgba(255, 255, 255, 0.95)', fontSize: 15, fontWeight: '600' },
});
