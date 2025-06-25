import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, RotateCcw } from 'lucide-react-native';
import { router } from 'expo-router';
import Wheel from '@/components/Wheel';
import { adventureItems, GameItem } from '@/data/gameData';

export default function AdventureScreen() {
  const [currentAdventure, setCurrentAdventure] = useState<GameItem | null>(null);
  const [showResult, setShowResult] = useState(false);

  const wheelColors = [
    '#F59E0B', '#D97706', '#F97316', '#EA580C', '#DC2626',
    '#FBBF24', '#F59E0B', '#F97316', '#D97706', '#EA580C',
    '#FCD34D', '#FBBF24', '#F59E0B', '#F97316', '#D97706',
    '#FDE68A', '#FCD34D', '#FBBF24', '#F59E0B', '#F97316',
    '#FEF3C7', '#FDE68A', '#FCD34D', '#FBBF24', '#F59E0B',
  ];

  const handleAdventureSelected = (adventure: GameItem) => {
    setCurrentAdventure(adventure);
    setShowResult(true);
  };

  const resetGame = () => {
    setCurrentAdventure(null);
    setShowResult(false);
  };

  const goBack = () => {
    router.back();
  };

  return (
    <LinearGradient
      colors={['#FEF3C7', '#FDE68A']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <ArrowLeft size={24} color="#D97706" />
          </TouchableOpacity>
          <Text style={styles.title}>Hot Spin</Text>
          <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
            <RotateCcw size={20} color="#D97706" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Descubre desafíos picantes y atrevidos
        </Text>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Wheel
            items={adventureItems}
            onItemSelected={handleAdventureSelected}
            colors={wheelColors}
          />

          {showResult && currentAdventure && (
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
                <Text style={styles.actionButtonText}>Nuevo Desafío</Text>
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
    color: '#D97706',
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
    color: '#D97706',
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
    backgroundColor: '#F59E0B',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#F59E0B',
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
    borderColor: '#F59E0B',
  },
  secondaryButtonText: {
    color: '#F59E0B',
    fontSize: 16,
    fontWeight: 'bold',
  },
});