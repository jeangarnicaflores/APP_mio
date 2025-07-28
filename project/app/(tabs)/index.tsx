import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Play, Plus, Trash2, Users, UserPlus } from 'lucide-react-native';
import { router } from 'expo-router';

interface Player {
  id: string;
  name: string;
}

// Declaración de tipos para el objeto global
declare global {
  var gamePlayers: Player[] | undefined;
  var currentPlayerIndex: number | undefined;
}

export default function HomeScreen() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const addPlayer = () => {
    if (newPlayerName.trim().length < 2) {
      Alert.alert('Error', 'Por favor ingresa un nombre válido (mínimo 2 caracteres)');
      return;
    }

    if (players.length >= 15) {
      Alert.alert('Límite alcanzado', 'Máximo 15 jugadores permitidos');
      return;
    }

    if (players.some(player => player.name.toLowerCase() === newPlayerName.trim().toLowerCase())) {
      Alert.alert('Error', 'Ya existe un jugador con ese nombre');
      return;
    }

    const newPlayer: Player = {
      id: Date.now().toString(),
      name: newPlayerName.trim()
    };

    const updatedPlayers = [...players, newPlayer];
    setPlayers(updatedPlayers);
    setNewPlayerName('');
    
    // Si ya estamos registrados, actualizar inmediatamente los jugadores globales
    if (isRegistered) {
      (global as any).gamePlayers = updatedPlayers;
      console.log('Jugadores actualizados:', updatedPlayers);
    }
  };

  const removePlayer = (playerId: string) => {
    const updatedPlayers = players.filter(player => player.id !== playerId);
    setPlayers(updatedPlayers);
    
    // Si ya estamos registrados, actualizar inmediatamente los jugadores globales
    if (isRegistered) {
      (global as any).gamePlayers = updatedPlayers;
      // Si eliminamos al jugador actual, resetear el índice
      const currentIndex = (global as any).currentPlayerIndex || 0;
      if (currentIndex >= updatedPlayers.length) {
        (global as any).currentPlayerIndex = 0;
      }
      console.log('Jugadores actualizados:', updatedPlayers);
    }
  };

  const startGame = () => {
    if (players.length === 0) {
      Alert.alert('Error', 'Debes registrar al menos un jugador');
      return;
    }

    setIsRegistered(true);
    // Guardar los jugadores globalmente
    (global as any).gamePlayers = players;
    (global as any).currentPlayerIndex = 0;
    
    console.log('Jugadores guardados:', players); // Debug
    
    setTimeout(() => {
      router.push('/menu');
    }, 1500);
  };

  // Función para regresar a la pantalla de registro
  const addMorePlayers = () => {
    setIsRegistered(false);
  };

  if (isRegistered) {
    return (
      <LinearGradient
        colors={['#8B5CF6', '#EC4899']}
        style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.successContainer}>
            <View style={styles.successIcon}>
              <Users size={48} color="#FFFFFF" />
            </View>
            <Text style={styles.successTitle}>¡Jugadores Registrados!</Text>
            <Text style={styles.successSubtitle}>{players.length} participante{players.length > 1 ? 's' : ''}</Text>
            <Text style={styles.successMessage}>Preparando los juegos...</Text>
            
            {/* Botón para agregar más jugadores */}
            <TouchableOpacity
              style={styles.addMoreButton}
              onPress={addMorePlayers}
              activeOpacity={0.8}>
              <UserPlus size={20} color="#8B5CF6" />
              <Text style={styles.addMoreButtonText}>Agregar más jugadores</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#8B5CF6', '#EC4899']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.header}>
              <Image 
                source={require('@/assets/images/1.png')} 
                style={styles.logo}
                resizeMode="contain"
              />
              <Text style={styles.subtitle}>¡Gira la ruleta y diviértete!</Text>
            </View>

            <View style={styles.registrationCard}>
              <View style={styles.iconContainer}>
                <Users size={40} color="#8B5CF6" />
              </View>
              
              <Text style={styles.cardTitle}>Registro de Participantes</Text>
              <Text style={styles.cardSubtitle}>Registra de 1 a 15 jugadores</Text>

              <View style={styles.inputSection}>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Nombre del jugador"
                    placeholderTextColor="#9CA3AF"
                    value={newPlayerName}
                    onChangeText={setNewPlayerName}
                    maxLength={20}
                    autoCapitalize="words"
                    onSubmitEditing={addPlayer}
                  />
                  <TouchableOpacity
                    style={[
                      styles.addButton,
                      (newPlayerName.trim().length < 2 || players.length >= 15) && styles.addButtonDisabled
                    ]}
                    onPress={addPlayer}
                    disabled={newPlayerName.trim().length < 2 || players.length >= 15}>
                    <Plus size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.playerCount}>
                  {players.length}/15 jugadores registrados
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
                <Text style={styles.startButtonText}>Iniciar Juego</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Sistema de turnos automático • 3 modalidades de juego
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 280,
    height: 120,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  registrationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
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
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 30,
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
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  successTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 24,
    color: '#FFFFFF',
    marginBottom: 20,
    opacity: 0.9,
  },
  successMessage: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 30,
  },
  addMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  addMoreButtonText: {
    color: '#8B5CF6',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});