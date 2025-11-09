import { useRouter } from 'expo-router'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'

export default function Inicio() {
    const router = useRouter()

    return (
        <ScrollView className="bg-white p-6">
            <View className="flex-1 justify-center h-full">
                <Text className="text-xl font-bold mb-4 text-gray-800">Atención Médica</Text>

                <TouchableOpacity
                    onPress={() => router.push('/solicitud')}
                    className="bg-blue-600 rounded-2xl p-4 mb-4"
                >
                    <Text className="text-white text-lg text-center font-semibold">
                        Solicitud Médica
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.push('/mapa')}
                    className="bg-indigo-600 rounded-2xl p-4 mb-4"
                >
                    <Text className="text-white text-lg text-center font-semibold">
                        Mapa / Ubicación
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}