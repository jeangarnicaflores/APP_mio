import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, RotateCcw } from 'lucide-react-native';
import { router } from 'expo-router';
import Wheel from '@/components/Wheel';
import { challengeItems, GameItem } from '@/data/gameData';

export default function ChallengeScreen() {
  const [currentChallenge, setCurrentChallenge] = useState<GameItem | null>(null);
  const [showResult, setShowResult] = useState(false);

  const wheelColors = [
    '#10B981', '#047857', '#059669', '#0D9488', '#0F766E',
    '#34D399', '#10B981', '#059669', '#047857', '#0D9488',
    '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857',
    '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669',
    '#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981',
  ];

  const handleChallengeSelected = (challenge: GameItem) => {
    setCurrentChallenge(challenge);
    setShowResult(true);
  };

  const resetGame = () => {
    setCurrentChallenge(null);
    setShowResult(false);
  };

  const goBack = () => {
    router.back();
  };

  return (
    <LinearGradient
      colors={['#ECFDF5', '#D1FAE5']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <ArrowLeft size={24} color="#047857" />
          </TouchableOpacity>
          <Text style={styles.title}>Etílico Spin</Text>
          <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
            <RotateCcw size={20} color="#047857" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          ¡Atrévete a completar retos divertidos!
        </Text>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Wheel
            items={challengeItems}
            onItemSelected={handleChallengeSelected}
            colors={wheelColors}
          />

          {showResult && currentChallenge && (
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
                <Text style={styles.actionButtonText}>Siguiente Desafío</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryButton} onPress={goBack}>
                <Text style={styles.secondaryButtonText}>Volver al Menú</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#047857',
  },
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  subtitle: {
    fontSize: 16,
    color: '#047857',
    textAlign: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    opacity: 0.8,
  },
  content: {
    flex: 1,
  },
  actionContainer: {
    padding: 20,
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#10B981',
  },
  secondaryButtonText: {
    color: '#10B981',
    fontSize: 16,
    fontWeight: 'bold',
  },
});