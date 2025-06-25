import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, RotateCcw } from 'lucide-react-native';
import { router } from 'expo-router';
import Wheel from '@/components/Wheel';
import { triviaQuestions, GameItem } from '@/data/gameData';

export default function TriviaScreen() {
  const [currentQuestion, setCurrentQuestion] = useState<GameItem | null>(null);
  const [showResult, setShowResult] = useState(false);

  const wheelColors = [
    '#3B82F6', '#1E40AF', '#2563EB', '#1D4ED8', '#1E3A8A',
    '#60A5FA', '#3B82F6', '#2563EB', '#1E40AF', '#1D4ED8',
    '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1E40AF',
    '#DBEAFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB',
    '#EBF4FF', '#DBEAFE', '#93C5FD', '#60A5FA', '#3B82F6',
  ];

  const handleQuestionSelected = (question: GameItem) => {
    setCurrentQuestion(question);
    setShowResult(true);
  };

  const resetGame = () => {
    setCurrentQuestion(null);
    setShowResult(false);
  };

  const goBack = () => {
    router.back();
  };

  return (
    <LinearGradient
      colors={['#EBF4FF', '#DBEAFE']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <ArrowLeft size={24} color="#1E40AF" />
          </TouchableOpacity>
          <Text style={styles.title}>Clásico Spin</Text>
          <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
            <RotateCcw size={20} color="#1E40AF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Gira la ruleta y responde preguntas de cultura general
        </Text>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Wheel
            items={triviaQuestions}
            onItemSelected={handleQuestionSelected}
            colors={wheelColors}
          />

          {showResult && currentQuestion && (
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={resetGame}>
                <Text style={styles.actionButtonText}>Girar Nuevamente</Text>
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
    color: '#1E40AF',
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
    color: '#1E40AF',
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
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#3B82F6',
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
    borderColor: '#3B82F6',
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: 'bold',
  },
});