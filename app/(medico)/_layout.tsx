import { Tabs } from 'expo-router'
import { Calendar, ClipboardList, User, Users } from 'lucide-react-native'

export default function MedicoLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#059669' }}>
            <Tabs.Screen
                name="inicio"
                options={{ title: 'Inicio', tabBarIcon: ({ color }) => <ClipboardList color={color} /> }}
            />
            <Tabs.Screen
                name="pacientes"
                options={{ title: 'Pacientes', tabBarIcon: ({ color }) => <Users color={color} /> }}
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