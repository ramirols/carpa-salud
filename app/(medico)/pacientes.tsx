import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import { FlatList, Text, View } from 'react-native'

export default function Pacientes() {
    const [pacientes, setPacientes] = useState<any[]>([])

    useEffect(() => {
        const channel = supabase
            .channel('llamadas')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'llamadas' }, async (payload) => {
                const { data: userData } = await supabase.auth.getUser()
                const medicoId = userData.user?.id
                if (payload.new.medico_id === medicoId) {
                    setPacientes(prev => {
                        const exists = prev.some(p => p.id === payload.new.id)
                        if (!exists) return [payload.new, ...prev]
                        return prev
                    })
                }
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [])


    useEffect(() => {
        const fetchPacientes = async () => {
            const { data: userData } = await supabase.auth.getUser()
            const medicoId = userData.user?.id

            const { data, error } = await supabase
                .from('llamadas')
                .select('id, tipo, fecha, pacientes:paciente_id (nombre, email, telefono)')
                .eq('medico_id', medicoId)
                .order('fecha', { ascending: false })

            if (!error && data) setPacientes(data)
        }

        fetchPacientes()
    }, [])

    return (
        <View className="flex-1 bg-white p-6">
            <Text className="text-2xl font-bold text-blue-600 mb-4">Pacientes</Text>

            {pacientes.length === 0 ? (
                <Text className="text-gray-500 text-center mt-10">No tienes consultas registradas</Text>
            ) : (
                <FlatList
                    data={pacientes}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View className="border border-gray-200 rounded-lg p-4 mb-3">
                            <Text className="font-semibold text-lg">{item.pacientes?.nombre}</Text>
                            <Text className="text-gray-600">{item.pacientes?.email}</Text>
                            <Text className="text-gray-600">Tel: {item.pacientes?.telefono}</Text>
                            <Text className="text-blue-600 mt-1">
                                Tipo: {item.tipo === 'teleconsulta' ? '💻 Teleconsulta' : '📞 Telefónica'}
                            </Text>
                            <Text className="text-gray-500 text-sm">
                                {new Date(item.fecha).toLocaleString()}
                            </Text>
                        </View>
                    )}
                />
            )}
        </View>
    )
}