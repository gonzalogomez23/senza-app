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

/**
 * Gets the next pending step based on the checklist and profile.
 */
export function getNextPendingStep(
	checklist: {
		photo?: boolean;
		video?: boolean;
		cuisines?: boolean;
		menu?: boolean;
		availability?: boolean;
	},
	profile?: { displayName?: string | null; publicSlug?: string | null } | null,
): number {
	// If there is no basic profile (displayName or slug), the next step is 0
	if (!profile?.displayName || !profile?.publicSlug) {
		return 0;
	}
	
	// Step 1: Media - if photo or video are not complete
	if (!checklist.photo || !checklist.video) {
		return 1;
	}
	
	// Step 2: Cuisines
	if (!checklist.cuisines) {
		return 2;
	}
	
	// Step 3: Menus
	if (!checklist.menu) {
		return 3;
	}
	
	// Step 4: Availability
	if (!checklist.availability) {
		return 4;
	}
	
	// Step 5: Review - only if all are complete
	return 5;
}

/**
 * Checks if a step is available based on the checklist and profile.
 */
export function isStepAvailable(
	step: number,
	checklist: {
		photo?: boolean;
		video?: boolean;
		cuisines?: boolean;
		menu?: boolean;
		availability?: boolean;
	},
	profile?: { displayName?: string | null; publicSlug?: string | null } | null,
): boolean {
	// Step 0 is always available
	if (step === 0) return true;
	
	// Step 1 requires basic profile to be complete
	if (step === 1) {
		return profile?.displayName !== null && profile?.displayName !== undefined && 
		       profile?.publicSlug !== null && profile?.publicSlug !== undefined;
	}
	
	// Step 2 requires photo and video to be complete
	if (step === 2) return checklist.photo === true && checklist.video === true;
	
	// Step 3 requires cuisines to be complete
	if (step === 3) return checklist.cuisines === true;
	
	// Step 4 requires menu to be complete
	if (step === 4) return checklist.menu === true;
	
	// Step 5 requires availability to be complete
	if (step === 5) return checklist.availability === true;
	
	return false;
}
