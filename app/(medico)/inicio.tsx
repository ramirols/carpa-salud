import { TouchableOpacity, Text, View } from "react-native"
import { useRouter } from "expo-router"

export default function Inicio() {
    const router = useRouter()

    return (
        <View className="flex-1 items-center justify-center">
            <Text className="text-lg text-gray-700">Inicio</Text>

            {/* Botón para cambiar de En Lina o No En linea con un check */}
            <TouchableOpacity
                onPress={() => router.push('/solicitud')}
                className="bg-blue-600 rounded-2xl p-4 mb-4"
            >
                <Text className="text-white text-lg text-center font-semibold">
                    En Linea
                </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
                onPress={() => router.push('/solicitud')}
                className="bg-blue-600 rounded-2xl p-4 mb-4"
            >
                <Text className="text-white text-lg text-center font-semibold">
                    No En Linea
                </Text>
            </TouchableOpacity>
        </View>
    )
}