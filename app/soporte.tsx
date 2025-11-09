import { Linking, Text, TouchableOpacity, View } from 'react-native'

export default function Soporte() {
    return (
        <View className="flex-1 bg-white items-center justify-center p-6">
            <Text className="text-xl font-bold mb-3 text-blue-600">
                Soporte Técnico
            </Text>
            <Text className="text-gray-600 mb-4 text-center">
                Si tienes algún inconveniente con tu cuenta, contáctanos.
            </Text>

            <TouchableOpacity
                onPress={() => Linking.openURL('https://wa.me/51997676432')}
                className="bg-green-600 px-6 py-3 rounded-xl"
            >
                <Text className="text-white font-semibold">Contactar por WhatsApp</Text>
            </TouchableOpacity>
        </View>
    )
}