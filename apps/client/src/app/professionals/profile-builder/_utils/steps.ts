export const PROFILE_STEPS = [
	"Profile",
	"Media",
	"Cuisines",
	"Menus",
	"Availability",
	"Review",
] as const;

export const TOTAL_STEPS = PROFILE_STEPS.length;

export function clampStep(n: number) {
	return Math.min(Math.max(n, 0), TOTAL_STEPS - 1);
}

export function toStepNumber(v?: string | string[] | null) {
	const n = Number(Array.isArray(v) ? v[0] : v);
	return Number.isFinite(n) ? clampStep(n) : 0;
}

export function nextStep(current: number) {
	return clampStep(current + 1);
}
export function prevStep(current: number) {
	return clampStep(current - 1);
}
