import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Plus, Trash2 } from 'lucide-react-native';
import { router } from 'expo-router';
import Logo from '@/components/Logo';
import SoundButton from '@/components/SoundButton';
import { brandGradient } from '@/constants/brand';
import { MAX_PLAYERS, useGame } from '@/context/GameContext';

export default function HomeScreen() {
  const { players, started, dispatch } = useGame();
  const [newPlayerName, setNewPlayerName] = useState('');
  const [error, setError] = useState('');

  const name = newPlayerName.trim();
  const isFull = players.length >= MAX_PLAYERS;
  const canAdd = name.length >= 2 && !isFull;

  const addPlayer = () => {
    if (isFull) {
      setError(`Máximo ${MAX_PLAYERS} jugadores permitidos`);
      return;
    }
    if (name.length < 2) {
      setError('Ingresa un nombre de al menos 2 caracteres');
      return;
    }
    if (players.some((player) => player.name.toLowerCase() === name.toLowerCase())) {
      setError('Ya existe un jugador con ese nombre');
      return;
    }
    dispatch({ type: 'add', name });
    setNewPlayerName('');
    setError('');
  };

  const removePlayer = (id: string) => {
    dispatch({ type: 'remove', id });
    setError('');
  };

  const startGame = () => {
    dispatch({ type: 'start' });
    router.push('/menu');
  };

  return (
    <LinearGradient
      {...brandGradient}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.sound}>
              <SoundButton />
            </View>
            <View style={styles.header}>
              <Logo />
              <Text style={styles.subtitle}>¡Gira la ruleta y diviértete!</Text>
            </View>

            <View style={styles.registrationCard}>
              <Text style={styles.cardTitle}>¿Quiénes juegan?</Text>
              <Text style={styles.cardSubtitle}>Registra de 1 a 15 jugadores</Text>

              <View style={styles.inputSection}>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Nombre del jugador"
                    placeholderTextColor="#9CA3AF"
                    value={newPlayerName}
                    onChangeText={(text) => {
                      setNewPlayerName(text);
                      setError('');
                    }}
                    maxLength={20}
                    autoCapitalize="words"
                    onSubmitEditing={addPlayer}
                  />
                  <TouchableOpacity
                    style={[
                      styles.addButton,
                      !canAdd && styles.addButtonDisabled
                    ]}
                    onPress={addPlayer}
                    disabled={!canAdd}>
                    <Plus size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>

                {error !== '' && <Text style={styles.error}>{error}</Text>}
                <Text style={styles.playerCount}>
                  {players.length}/{MAX_PLAYERS} jugadores registrados
                </Text>
              </View>

              {players.length > 0 && (
                <View style={styles.playersSection}>
                  <Text style={styles.playersTitle}>Jugadores Registrados:</Text>
                  <ScrollView style={styles.playersList} nestedScrollEnabled={true}>
                    {players.map((player, index) => (
                      <View key={player.id} style={styles.playerItem}>
                        <View style={styles.playerInfo}>
                          <View style={styles.playerNumber}>
                            <Text style={styles.playerNumberText}>{index + 1}</Text>
                          </View>
                          <Text style={styles.playerName}>{player.name}</Text>
                        </View>
                        <TouchableOpacity
                          style={styles.removeButton}
                          onPress={() => removePlayer(player.id)}>
                          <Trash2 size={16} color="#EF4444" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                </View>
              )}

              <TouchableOpacity
                style={[
                  styles.startButton,
                  players.length === 0 && styles.startButtonDisabled
                ]}
                onPress={startGame}
                disabled={players.length === 0}>
                <Play size={20} color="#FFFFFF" />
                <Text style={styles.startButtonText}>
                  {started ? 'Continuar Juego' : 'Iniciar Juego'}
                </Text>
              </TouchableOpacity>

              {started && (
                <TouchableOpacity
                  style={styles.restartButton}
                  onPress={() => dispatch({ type: 'restart' })}>
                  <Text style={styles.restartButtonText}>Reiniciar turnos y rondas</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Turnos automáticos • 3 modos de juego
              </Text>
            </View>
          </View>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    minHeight: '100%',
    justifyContent: 'center',
  },
  sound: {
    position: 'absolute',
    top: 12,
    right: 16,
    zIndex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#312E81',
    textAlign: 'center',
    fontWeight: '700',
  },
  registrationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputSection: {
    width: '100%',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 8,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: 56,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    marginRight: 8,
  },
  addButton: {
    width: 56,
    height: 56,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  playerCount: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  playersSection: {
    width: '100%',
    marginBottom: 20,
  },
  playersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  playersList: {
    maxHeight: 200,
    width: '100%',
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  playerNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  playerNumberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  playerName: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
    flex: 1,
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#8B5CF6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  startButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  error: {
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 4,
  },
  restartButton: {
    marginTop: 12,
    padding: 12,
  },
  restartButtonText: {
    color: '#7C3AED',
    fontSize: 14,
    fontWeight: '600',
  },
});
