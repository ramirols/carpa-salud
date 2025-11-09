import { Tabs } from 'expo-router'
import { BarChart2, FileText, Users, Calendar, User } from 'lucide-react-native'

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#DC2626' }}>
      <Tabs.Screen
        name="inicio"
        options={{ title: 'Inicio', tabBarIcon: ({ color }) => <BarChart2 color={color} /> }}
      />
      <Tabs.Screen
        name="pacientes"
        options={{ title: 'Pacientes', tabBarIcon: ({ color }) => <Users color={color} /> }}
      />
      <Tabs.Screen
        name="medicos"
        options={{ title: 'Medicos', tabBarIcon: ({ color }) => <FileText color={color} /> }}
      />
      <Tabs.Screen
        name="citas"
        options={{ title: 'Citas', tabBarIcon: ({ color }) => <Calendar color={color} /> }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ title: 'Perfil', tabBarIcon: ({ color }) => <User color={color} /> }}
      />
    </Tabs>
  )
}