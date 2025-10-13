export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
	const reqId = crypto.randomUUID();
	const res = await fetch(`${API_URL}${path}`, {
		...init,
		headers: {
			"x-request-id": reqId,
			"Content-Type": "application/json",
			...init.headers,
		},
	});

	if (!res.ok) {
		throw new Error(`API error ${res.status} - ${res.statusText}`);
	}

	return await res.json();
}
