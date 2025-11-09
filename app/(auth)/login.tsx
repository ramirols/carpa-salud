import { supabase } from '@/lib/supabase'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'expo-router'
import { Eye, EyeOff } from 'lucide-react-native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Image, Linking, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as yup from 'yup'

const schema = yup.object({
    email: yup
        .string()
        .email('Correo inválido')
        .required('El correo es obligatorio'),
    password: yup
        .string()
        .min(6, 'Mínimo 6 caracteres')
        .required('La contraseña es obligatoria'),
})

export default function Login() {
    const router = useRouter()
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const onSubmit = async (data: { email: string; password: string }) => {
        setError('')

        const { data: authData, error } = await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password,
        })
        if (error) return setError(error.message)

        // 1. Buscar el rol en la tabla usuarios
        const { data: user } = await supabase
            .from('usuarios')
            .select('rol')
            .eq('email', data.email)
            .single()

        // 2. Redirigir según el rol
        switch (user?.rol) {
            case 'paciente':
                router.replace('/(paciente)/inicio')
                break
            case 'medico':
                router.replace('/(medico)/inicio')
                break
            case 'admin':
                router.replace('/(administrador)/inicio')
                break
            default:
                setError('No se encontró el rol del usuario')
        }
    }

    return (
        <View className="flex-1 bg-white justify-center p-6">
            <View className="flex items-center mb-8">
                <Image
                    source={require('@/assets/images/logo-carpa-salud.png')}
                    className="w-[80%] h-20"
                />
            </View>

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
            {errors.email && (
                <Text className="text-red-500 mb-2">{errors.email.message}</Text>
            )}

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
            {errors.password && (
                <Text className="text-red-500 mb-2">{errors.password.message}</Text>
            )}

            {error ? <Text className="text-red-500 mb-2">{error}</Text> : null}

            <TouchableOpacity
                disabled={isSubmitting}
                onPress={handleSubmit(onSubmit)}
                className={`${isSubmitting ? 'bg-blue-400' : 'bg-primary'
                    } w-full rounded-lg py-3 mt-2`}
            >
                <Text className="text-white text-center font-semibold">
                    {isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}
                </Text>
            </TouchableOpacity>

            <View className="mt-4 flex flex-row items-center justify-between w-full">
                <Text className="text-center text-gray-600">
                    ¿No tienes una cuenta?
                </Text>
                <TouchableOpacity onPress={() => router.push('/register')}>
                    <Text className="text-black underline text-center">Registrarse</Text>
                </TouchableOpacity>
            </View>

            <View className="mt-6 flex flex-col items-center justify-center">
                <TouchableOpacity
                    onPress={() => Linking.openURL('https://wa.me/51997676432')}
                    className="mt-4 bg-secondary rounded-lg py-3 w-64"
                >
                    <Text className="text-white text-center">Soporte (WhatsApp)</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('/soporte')} className="mt-2 bg-secondary rounded-lg py-3 w-64">
                    <Text className="text-white text-center">Afíliate como médico</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}