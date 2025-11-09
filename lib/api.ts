import { supabase } from "@/lib/supabase";

export const getEspecialidades = async () => {
    const { data, error } = await supabase.from("especialidades").select("*");
    if (error) throw error;
    return data;
};

export const updateEspecialidadMedico = async (userId: string, especialidadId: string) => {
    const { error } = await supabase
        .from("usuarios")
        .update({ especialidad_id: especialidadId })
        .eq("id", userId);

    if (error) throw error;
};

export const solicitarLlamada = async (pacienteId: string, medicoId: string, tipo: "teleconsulta" | "telefonica") => {
    const { data, error } = await supabase
        .from("llamadas")
        .insert([{ paciente_id: pacienteId, medico_id: medicoId, tipo }])
        .select()

    if (error) {
        console.error("Error al registrar la llamada:", error)
        return null
    }

    return data[0]
}