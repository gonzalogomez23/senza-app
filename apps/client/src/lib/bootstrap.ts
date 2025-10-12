export async function bootstrapSession(accessToken: string) {
	const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/auth/bootstrap", {
		method: "POST",
		headers: { Authorization: `Bearer ${accessToken}` },
	});
	if (!res.ok) throw new Error("Bootstrap failed");
	return res.json();
}

export async function fetchMe(accessToken: string) {
	const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/api/auth/me", {
		headers: { Authorization: `Bearer ${accessToken}` },
		cache: "no-store",
	});
	return res.json();
}
