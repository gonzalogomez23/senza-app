import { api } from "./api";

export async function bootstrapSession(accessToken: string) {
	return api("/auth/bootstrap", "", {
		method: "POST",
		headers: { Authorization: `Bearer ${accessToken}` },
	});
}

export async function fetchMe(accessToken: string) {
	return api("/api/auth/me", "", {
		headers: { Authorization: `Bearer ${accessToken}` },
		cache: "no-store",
	});
}
