/**
 * Traduce mensajes de error comunes de Supabase Auth al español
 */
const supabaseErrorTranslations: Record<string, string> = {
	"New password should be different from the old password.":
		"La nueva contraseña debe ser diferente a la contraseña actual.",
	"Invalid login credentials": "Credenciales de inicio de sesión inválidas.",
	"Email not confirmed": "El correo electrónico no ha sido confirmado.",
	"User already registered": "Este usuario ya está registrado.",
	"Password should be at least 6 characters": "La contraseña debe tener al menos 6 caracteres.",
	"Invalid email": "El correo electrónico no es válido.",
	"Email rate limit exceeded": "Se ha excedido el límite de envío de correos. Intenta más tarde.",
	"Token has expired or is invalid": "El token ha expirado o no es válido.",
	"User not found": "Usuario no encontrado.",
};

/**
 * Traduce un mensaje de error de Supabase Auth al español
 * @param error - El error de Supabase (puede ser Error, string, o un objeto con message)
 * @returns El mensaje traducido o el mensaje original si no hay traducción disponible
 */
export function translateSupabaseError(error: unknown): string {
	let errorMessage = "Ha ocurrido un error inesperado.";

	if (error instanceof Error) {
		errorMessage = error.message;
	} else if (typeof error === "string") {
		errorMessage = error;
	} else if (error && typeof error === "object" && "message" in error) {
		errorMessage = String(error.message);
	}

	// Buscar traducción exacta
	if (errorMessage in supabaseErrorTranslations) {
		return supabaseErrorTranslations[errorMessage];
	}

	// Buscar traducción parcial (por si el mensaje tiene variaciones)
	for (const [key, translation] of Object.entries(supabaseErrorTranslations)) {
		if (errorMessage.includes(key)) {
			return translation;
		}
	}

	// Si no hay traducción, devolver el mensaje original
	return errorMessage;
}

