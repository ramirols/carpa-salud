import { supabase } from '@/lib/supabase'
import { ChevronDown, Phone, Video } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View, Linking } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'

export default function Consulta() {
    const [especialidades, setEspecialidades] = useState<any[]>([])
    const [medicos, setMedicos] = useState<any[]>([])
    const [selectedEspecialidad, setSelectedEspecialidad] = useState<any | null>(null)
    const [selectedMedico, setSelectedMedico] = useState<any | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchEspecialidades = async () => {
            const { data, error } = await supabase.from('especialidades').select('*')
            if (!error) setEspecialidades(data)
        }
        fetchEspecialidades()
    }, [])

    const handleEspecialidadChange = async (especialidad: any) => {
        setSelectedEspecialidad(especialidad)
        setSelectedMedico(null)
        setLoading(true)
        const { data, error } = await supabase
            .from('usuarios')
            .select('id, nombre')
            .eq('rol', 'medico')
            .eq('especialidad_id', especialidad.id)
        setLoading(false)
        if (!error) setMedicos(data)
    }

    const handleLlamada = async (tipo: 'telefonica' | 'teleconsulta') => {
        if (!selectedMedico) {
            return Alert.alert('Selecciona un médico primero')
        }

        // obtener usuario actual
        const { data: userData } = await supabase.auth.getUser()
        const user = userData.user

        // obtener teléfono del médico
        const { data: medicoData } = await supabase
            .from('usuarios')
            .select('telefono')
            .eq('id', selectedMedico?.id)
            .single()

        // registrar la llamada
        const { error } = await supabase.from('llamadas').insert([
            {
                paciente_id: user?.id,
                medico_id: selectedMedico?.id,
                tipo,
            },
        ])
        if (error) return Alert.alert('Error', error.message)

        if (tipo === 'telefonica') {
            if (!medicoData?.telefono) {
                return Alert.alert('Error', 'El médico no tiene un número registrado')
            }

            // Abre el marcador con el número del médico
            const phoneNumber = `tel:${medicoData.telefono}`
            const canOpen = await Linking.canOpenURL(phoneNumber)
            if (canOpen) {
                await Linking.openURL(phoneNumber)
            } else {
                Alert.alert('Error', 'No se pudo abrir la app de llamadas')
            }
        } else {
            // teleconsulta → generamos un link de Meet
            const meetLink = `https://meet.google.com/new`

            // abrir en navegador
            const canOpen = await Linking.canOpenURL(meetLink)
            if (canOpen) {
                await Linking.openURL(meetLink)
            } else {
                Alert.alert('Error', 'No se pudo abrir Google Meet')
            }
        }
    }

    return (
        <View className="flex-1 bg-white p-6">
            <Text className="text-2xl font-bold text-center mb-6 text-blue-600">
                Solicitar Consulta
            </Text>

            {/* Especialidad */}
            <Text className="text-gray-600 mb-2">Especialidad</Text>
            <Dropdown
                style={styles.dropdownButtonStyle}
                placeholderStyle={styles.dropdownButtonTxtStyle}
                selectedTextStyle={styles.dropdownButtonTxtStyle}
                iconStyle={styles.dropdownButtonArrowStyle}
                data={especialidades}
                maxHeight={250}
                labelField="nombre"
                valueField="id"
                placeholder="Selecciona una especialidad"
                value={selectedEspecialidad?.id}
                onChange={(item) => handleEspecialidadChange(item)}
                renderRightIcon={() => <ChevronDown size={22} color="#151E26" />}
            />

            {/* Médico */}
            <Text className="text-gray-600 mt-4 mb-2">Médico</Text>
            <Dropdown
                style={[
                    styles.dropdownButtonStyle,
                    { opacity: selectedEspecialidad ? 1 : 0.6 },
                ]}
                placeholderStyle={styles.dropdownButtonTxtStyle}
                selectedTextStyle={styles.dropdownButtonTxtStyle}
                iconStyle={styles.dropdownButtonArrowStyle}
                data={medicos}
                maxHeight={250}
                labelField="nombre"
                valueField="id"
                placeholder="Selecciona un médico"
                value={selectedMedico?.id}
                onChange={(item) => setSelectedMedico(item)}
                disable={!selectedEspecialidad}
                renderRightIcon={() => <ChevronDown size={22} color="#151E26" />}
            />

            {/* Botones */}
            <View className="mt-6 flex-row justify-around">
                <TouchableOpacity
                    disabled={!selectedMedico}
                    onPress={() => handleLlamada('telefonica')}
                    className={`p-4 rounded-lg flex-row items-center ${selectedMedico ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                >
                    <Phone color="#fff" />
                    <Text className="text-white font-semibold ml-2">
                        Consulta Telefónica
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    disabled={!selectedMedico}
                    onPress={() => handleLlamada('teleconsulta')}
                    className={`p-4 rounded-lg flex-row items-center ${selectedMedico ? 'bg-green-600' : 'bg-gray-300'
                        }`}
                >
                    <Video color="#fff" />
                    <Text className="text-white font-semibold ml-2">Teleconsulta</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    dropdownButtonStyle: {
        height: 50,
        backgroundColor: '#E9ECEF',
        borderRadius: 12,
        paddingHorizontal: 12,
        marginBottom: 8,
    },
    dropdownButtonTxtStyle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#151E26',
    },
    dropdownButtonArrowStyle: {
        width: 22,
        height: 22,
    },
})