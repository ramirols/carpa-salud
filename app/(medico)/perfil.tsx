import { supabase } from "@/lib/supabase"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native"
import { Dropdown } from "react-native-element-dropdown"

export default function Perfil() {
    const [especialidades, setEspecialidades] = useState<any[]>([])
    const [selectedEspecialidad, setSelectedEspecialidad] = useState("")
    const [telefono, setTelefono] = useState("")
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState<any>(null)
    const router = useRouter()

    useEffect(() => {
        const fetchData = async () => {
            const { data: userData } = await supabase.auth.getUser()
            if (!userData?.user) return
            setUser(userData.user)

            const { data: especialidadesData } = await supabase
                .from("especialidades")
                .select("*")
            setEspecialidades(especialidadesData || [])

            const { data: medicoData } = await supabase
                .from("usuarios")
                .select("especialidad_id, telefono")
                .eq("id", userData.user.id)
                .single()

            if (medicoData?.especialidad_id) setSelectedEspecialidad(medicoData.especialidad_id)
            if (medicoData?.telefono) setTelefono(medicoData.telefono)
        }

        fetchData()
    }, [])

    const handleGuardar = async () => {
        if (!selectedEspecialidad) return Alert.alert("Selecciona una especialidad")
        if (!telefono.trim()) return Alert.alert("Ingresa tu número de teléfono")

        setLoading(true)
        const { error } = await supabase
            .from("usuarios")
            .update({
                especialidad_id: selectedEspecialidad,
                telefono: telefono.trim(),
            })
            .eq("id", user.id)

        setLoading(false)

        if (error) Alert.alert("Error", error.message)
        else Alert.alert("Éxito", "Perfil actualizado correctamente ✅")
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.replace('/(auth)/login')
    }

    return (
        <View className="flex-1 bg-white p-6">
            <Text className="text-2xl font-bold text-blue-600 mb-6 text-center">
                Perfil del Médico
            </Text>

            <Text className="text-gray-700 mb-2">Especialidad</Text>
            <Dropdown
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 10,
                }}
                data={especialidades}
                labelField="nombre"
                valueField="id"
                placeholder="Selecciona una especialidad"
                value={selectedEspecialidad}
                onChange={(item: any) => setSelectedEspecialidad(item.id)}
            />

            <Text className="text-gray-700 mb-2 mt-4">Teléfono</Text>
            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: "#ccc",
                    borderRadius: 8,
                    padding: 10,
                }}
                placeholder="Ej. 999999999"
                keyboardType="phone-pad"
                value={telefono}
                onChangeText={setTelefono}
            />

            <TouchableOpacity
                onPress={handleGuardar}
                disabled={loading}
                className={`mt-6 p-4 rounded-lg ${loading ? "bg-gray-400" : "bg-blue-600"}`}
            >
                <Text className="text-white text-center font-semibold">
                    {loading ? "Guardando..." : "Guardar Cambios"}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-lg mt-4"
            >
                <Text className="text-white font-semibold text-center">Cerrar sesión</Text>
            </TouchableOpacity>
        </View>
    )
}