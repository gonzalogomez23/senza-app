export type ApiErrorShape = {
	message?: string;
	error?: { message?: string };
	errors?: Record<string, string | string[]>;
};

export function normalizeApiError(e: unknown): string {
	if (e instanceof Error) return e.message;
	if (typeof e === "string") return e;
	if (e === null || e === undefined) return "Unexpected error";
	try {
		const obj = e as ApiErrorShape;
		if (obj?.error?.message) return obj.error.message;
		if (obj?.message) return obj.message;
		if (obj?.errors) return Object.values(obj.errors)[0]?.toString() || "Unexpected error";
	} catch {}
	return "Unexpected error";
}
