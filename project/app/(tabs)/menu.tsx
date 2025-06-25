import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CircleHelp as HelpCircle, Trophy, Zap, User, ArrowRight } from 'lucide-react-native';
import { router } from 'expo-router';

export default function MenuScreen() {
  const players = global.gamePlayers || [];
  const currentPlayerIndex = global.currentPlayerIndex || 0;
  const currentPlayer = players[currentPlayerIndex];

  const gameOptions = [
    {
      id: 'trivia',
      title: 'Clásico Spin',
      description: 'Demuestra tus conocimientos',
      subtitle: '25 preguntas de cultura general',
      icon: HelpCircle,
      colors: ['#3B82F6', '#1E40AF'],
      route: '/trivia',
    },
    {
      id: 'challenge',
      title: 'Etílico Spin',
      description: 'Atrévete a los retos',
      subtitle: '25 retos divertidos',
      icon: Trophy,
      colors: ['#10B981', '#047857'],
      route: '/challenge',
    },
    {
      id: 'adventure',
      title: 'Hot Spin',
      description: 'Sorpresas picantes',
      subtitle: '25 desafíos atrevidos',
      icon: Zap,
      colors: ['#F59E0B', '#D97706'],
      route: '/adventure',
    },
  ];

  const handleGameSelect = (route: string) => {
    router.push(route as any);
  };

  return (
    <LinearGradient
      colors={['#1F2937', '#374151']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Menú Principal</Text>
            <Text style={styles.subtitle}>Elige tu modalidad de juego</Text>
          </View>

          {/* Current Player Display */}
          {currentPlayer && (
            <View style={styles.currentPlayerCard}>
              <View style={styles.playerInfo}>
                <View style={styles.playerIcon}>
                  <User size={24} color="#EC4899" />
                </View>
                <View style={styles.playerDetails}>
                  <Text style={styles.playerLabel}>Turno actual</Text>
                  <Text style={styles.playerName}>{currentPlayer.name}</Text>
                  <Text style={styles.playerPosition}>
                    Jugador {currentPlayerIndex + 1} de {players.length}
                  </Text>
                </View>
              </View>
              <View style={styles.nextPlayerInfo}>
                <ArrowRight size={16} color="#6B7280" />
                <Text style={styles.nextPlayerText}>
                  {players.length > 1 
                    ? `Siguiente: ${players[(currentPlayerIndex + 1) % players.length].name}`
                    : 'Solo jugador'
                  }
                </Text>
              </View>
            </View>
          )}

          <View style={styles.gamesContainer}>
            {gameOptions.map((game) => {
              const IconComponent = game.icon;
              return (
                <TouchableOpacity
                  key={game.id}
                  style={styles.gameCard}
                  onPress={() => handleGameSelect(game.route)}
                  activeOpacity={0.8}>
                  <LinearGradient
                    colors={game.colors}
                    style={styles.gameCardGradient}>
                    <View style={styles.gameCardContent}>
                      <View style={styles.gameIcon}>
                        <IconComponent size={32} color="#FFFFFF" />
                      </View>
                      
                      <View style={styles.gameInfo}>
                        <Text style={styles.gameTitle}>{game.title}</Text>
                        <Text style={styles.gameDescription}>{game.description}</Text>
                        <Text style={styles.gameSubtitle}>{game.subtitle}</Text>
                      </View>

                      <View style={styles.playButton}>
                        <Text style={styles.playButtonText}>JUGAR</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Cada ruleta tiene 25 casillas únicas
            </Text>
            <Text style={styles.footerSubtext}>
              ¡Gira y descubre qué te espera!
            </Text>
          </View>
        </View>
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
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#D1D5DB',
    textAlign: 'center',
  },
  currentPlayerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  playerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  playerDetails: {
    flex: 1,
  },
  playerLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  playerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  playerPosition: {
    fontSize: 14,
    color: '#6B7280',
  },
  nextPlayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  nextPlayerText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
  gamesContainer: {
    flex: 1,
    gap: 20,
  },
  gameCard: {
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  gameCardGradient: {
    borderRadius: 16,
    padding: 20,
  },
  gameCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  gameDescription: {
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 2,
  },
  gameSubtitle: {
    fontSize: 12,
    color: '#D1D5DB',
    opacity: 0.8,
  },
  playButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  footerText: {
    color: '#D1D5DB',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 4,
  },
  footerSubtext: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
  },
});