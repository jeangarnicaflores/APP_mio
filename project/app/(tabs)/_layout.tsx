import { Tabs } from 'expo-router'
import {
  Chrome as HomeIcon,
  Menu as MenuIcon,
  CircleHelp as TriviaIcon,
  Trophy as EtilicoIcon,
  Zap as HotIcon,
} from 'lucide-react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function TabLayout() {
  const insets = useSafeAreaInsets()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#EC4899',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingTop: 8,
          paddingBottom: insets.bottom + 8,
          height: insets.bottom + 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ size, color }) => <HomeIcon size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="menu"
        options={{
          title: 'Menú',
          tabBarIcon: ({ size, color }) => <MenuIcon size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="trivia"
        options={{
          title: 'Clásico',
          tabBarIcon: ({ size, color }) => <TriviaIcon size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="challenge"
        options={{
          title: 'Etílico',
          tabBarIcon: ({ size, color }) => <EtilicoIcon size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="adventure"
        options={{
          title: 'Hot',
          tabBarIcon: ({ size, color }) => <HotIcon size={size} color={color} />,
        }}
      />
    </Tabs>
  )
}
