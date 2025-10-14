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
		const err = await res.json().catch(() => ({}));
		throw new Error(err?.error?.message || err?.message || `API ${res.status}`);
	}

	return await res.json();
}
