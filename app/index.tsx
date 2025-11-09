import { supabase } from '@/lib/supabase'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'

export default function Index() {
    const router = useRouter()

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) return router.replace('/(auth)/login')

            const { data: user } = await supabase
                .from('usuarios')
                .select('rol')
                .eq('id', session.user.id)
                .single()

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
                    router.replace('/(auth)/login')
            }
        }

        checkSession()
    }, [])

    return (
        <View className="flex-1 items-center justify-center bg-white">
            <ActivityIndicator size="large" color="#2563EB" />
        </View>
    )
}