import { supabase } from '@/lib/supabase'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'expo-router'
import { Eye, EyeOff } from 'lucide-react-native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as yup from 'yup'

const schema = yup.object().shape({
    nombre: yup.string().required('El nombre es obligatorio'),
    email: yup.string().email('Correo inválido').required('El correo es obligatorio'),
    telefono: yup.string().min(6, 'Teléfono inválido'),
    direccion: yup.string().nullable(),
    password: yup.string().min(6, 'Mínimo 6 caracteres').required('La contraseña es obligatoria'),
})

export default function Register() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const onSubmit = async (data: any) => {
        try {
            setLoading(true)

            // 1. Crear usuario en Supabase Auth
            const { data: authData, error: signUpError } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
            })

            if (signUpError) throw signUpError

            // 2. Insertar en tabla usuarios
            const userId = authData.user?.id
            if (userId) {
                const { error: insertError } = await supabase.from('usuarios').insert([
                    {
                        id: userId,
                        email: data.email,
                        nombre: data.nombre,
                        telefono: data.telefono || null,
                        direccion: data.direccion || null,
                        rol: 'paciente',
                    },
                ])
                if (insertError) throw insertError
            }

            Alert.alert('Registro exitoso', 'Tu cuenta ha sido creada exitosamente.')
            router.replace('/(auth)/login')
        } catch (err: any) {
            Alert.alert('Error', err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <ScrollView
            className="flex-1 bg-white p-6"
            contentContainerStyle={{ paddingVertical: 40 }}
        >
            <Text className="text-2xl font-bold mb-6 text-primary text-center">
                Crear cuenta
            </Text>

            <Controller
                control={control}
                name="nombre"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        placeholder="Nombre completo"
                        value={value}
                        onChangeText={onChange}
                        className="border border-gray-300 rounded-lg w-full px-4 py-2 mb-2"
                    />
                )}
            />
            {errors.nombre && <Text className="text-red-500 mb-2">{errors.nombre.message}</Text>}

            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        placeholder="Correo electrónico"
                        value={value}
                        onChangeText={onChange}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        className="border border-gray-300 rounded-lg w-full px-4 py-2 mb-2"
                    />
                )}
            />
            {errors.email && <Text className="text-red-500 mb-2">{errors.email.message}</Text>}

            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                    <View className="relative">
                        <TextInput
                            placeholder="Contraseña"
                            secureTextEntry={!showPassword}
                            value={value}
                            onChangeText={onChange}
                            className="border border-gray-300 rounded-lg w-full px-4 py-2 mb-2"
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2"
                        >
                            <Text className="text-gray-500">
                                {showPassword ? <Eye color="gray" size={24} /> : <EyeOff color="gray" size={24} />}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
            {errors.password && <Text className="text-red-500 mb-2">{errors.password.message}</Text>}
            <Controller
                control={control}
                name="telefono"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        placeholder="Teléfono"
                        value={value}
                        onChangeText={onChange}
                        keyboardType="phone-pad"
                        className="border border-gray-300 rounded-lg w-full px-4 py-2 mb-2"
                    />
                )}
            />

            <Controller
                control={control}
                name="direccion"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        placeholder="Dirección"
                        onChangeText={onChange}
                        className="border border-gray-300 rounded-lg w-full px-4 py-2 mb-2"
                    />
                )}
            />

            <TouchableOpacity
                disabled={loading}
                onPress={handleSubmit(onSubmit)}
                className={`bg-primary w-full rounded-lg py-3 mt-3 ${loading ? 'opacity-50' : ''}`}
            >
                <Text className="text-white text-center font-semibold">
                    {loading ? 'Registrando...' : 'Registrarse'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => router.replace('/(auth)/login')}
                className="mt-4"
            >
                <Text className="text-black underline text-center">¿Ya tienes cuenta? Inicia sesión</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}