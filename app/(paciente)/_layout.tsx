import { Tabs } from 'expo-router'
import { Calendar, History, Home, Map, User } from 'lucide-react-native'

export default function PacienteLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#2563EB' }}>
            <Tabs.Screen
                name="inicio"
                options={{ title: 'Inicio', tabBarIcon: ({ color }) => <Home color={color} /> }}
            />
            <Tabs.Screen
                name="citas"
                options={{ title: 'Citas', tabBarIcon: ({ color }) => <Calendar color={color} /> }}
            />
            <Tabs.Screen
                name="historial"
                options={{ title: 'Historial', tabBarIcon: ({ color }) => <History color={color} /> }}
            />
            <Tabs.Screen
                name="consulta"
                options={{ title: 'Consulta', tabBarIcon: ({ color }) => <Map color={color} /> }}
            />
            <Tabs.Screen
                name="perfil"
                options={{ title: 'Perfil', tabBarIcon: ({ color }) => <User color={color} /> }}
            />
        </Tabs>
    )
}