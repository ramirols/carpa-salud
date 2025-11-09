import { supabase } from '@/lib/supabase'
import { useRouter } from 'expo-router'
import { Text, TouchableOpacity, View } from 'react-native'

export default function Perfil() {
    const router = useRouter()

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.replace('/(auth)/login')
    }

    return (
        <View className="flex-1 bg-white items-center justify-center">
            <Text className="text-lg mb-4 text-gray-800">Perfil del usuario</Text>
            <TouchableOpacity
                onPress={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-lg"
            >
                <Text className="text-white font-semibold">Cerrar sesión</Text>
            </TouchableOpacity>
        </View>
    )
}