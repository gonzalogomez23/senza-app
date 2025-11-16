import { normalizeApiError } from "./apiError";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function api<T>(
	path: string,
	accessToken: string,
	init: RequestInit = {},
): Promise<T> {
	const reqId = crypto.randomUUID();
	const res = await fetch(`${API_URL}/api${path}`, {
		...init,
		headers: {
			"x-request-id": reqId,
			"Content-Type": "application/json",
			Authorization: `Bearer ${accessToken}`,
			...init.headers,
		},
		cache: "no-store",
	});

	if (!res.ok) {
		// Clonar la respuesta para poder leerla sin consumir el stream original
		const clonedRes = res.clone();
		let payload: any = null;
		try {
			const contentType = clonedRes.headers.get("content-type");
			if (contentType?.includes("application/json")) {
				payload = await clonedRes.json();
			} else {
				const text = await clonedRes.text();
				payload = text || null;
			}
		} catch (err) {
			// Si falla al leer la respuesta, payload queda como null
			console.error("Error reading error response:", err);
		}
		const errorMessage = normalizeApiError(payload);
		const finalMessage = errorMessage || `API Error ${res.status}: ${res.statusText}`;
		console.error(`API Error [${res.status}]:`, { path, payload, finalMessage });
		throw new Error(finalMessage);
	}

	return await res.json();
}
