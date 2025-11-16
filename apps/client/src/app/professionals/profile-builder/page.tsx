export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";

import { api } from "@client/lib/api";
import { requireSession } from "@client/lib/auth";
import { Stepper } from "@client/components/Stepper";
import AvailabilityStep from "./_steps/AvailabilityStep";
import CuisinesStep from "./_steps/CuisinesStep";
import MediaStep from "./_steps/MediaStep";
import MenusStep from "./_steps/MenusStep";
import ProfileMetaStep from "./_steps/ProfileMetaStep";
import ReviewStep from "./_steps/ReviewStep";
import { toStepNumber, PROFILE_STEPS, getNextPendingStep } from "./_utils/steps";

type Props = { searchParams?: { step?: string } };

export default async function ProfileBuilderPage({ searchParams }: Props) {
	const { session, accessToken } = await requireSession();
	if (!session) redirect("/auth/signin");

	const me = await api<{ user: any; profile: any; checklist: any }>("/auth/me", accessToken);
	const profile = await api<{ displayName?: string | null; publicSlug?: string | null }>("/professionals/profile", accessToken);
	const checklist = me.checklist ?? {};

	// Determine the next pending step
	const nextPendingStep = getNextPendingStep(checklist, profile);
	const requestedStep = toStepNumber(searchParams?.step);

	// Only allow access to the next pending step
	// If trying to access another step, redirect to the next pending step
	if (requestedStep !== nextPendingStep) {
		redirect(`/professionals/profile-builder?step=${nextPendingStep}`);
	}

	const step = nextPendingStep;

	return (
		<main className="flex min-h-screen w-full items-start justify-center py-6 px-4">
			<div className="flex w-full max-w-5xl flex-col gap-10">
				<div className="space-y-3">
					<h1 className="font-medium text-4xl">Construye tu perfil</h1>
					<p className="text-base text-muted-foreground">
						Completa cada paso para que podamos presentar tu propuesta con el mejor aspecto posible.
					</p>
				</div>
				<div className="shadow-soft-filter">
					<div className="px-4">
						<Stepper />
					</div>
					<div className="w-full border-none bg-white text-left rounded-xl py-8 px-4 lg:px-8 -mt-px">
						<div className="border-b border-border pb-4">
							<div className="text-3xl font-semibold text-foreground">
								{PROFILE_STEPS[step]}
							</div>
						</div>
						<div className="pt-6">
							{step === 0 && <ProfileMetaStep accessToken={accessToken} me={me} profile={profile} />}
							{step === 1 && <MediaStep accessToken={accessToken} profile={profile} />}
							{step === 2 && <CuisinesStep accessToken={accessToken} profile={profile} />}
							{step === 3 && <MenusStep accessToken={accessToken} profile={profile} />}
							{step === 4 && <AvailabilityStep accessToken={accessToken} profile={profile} />}
							{step === 5 && <ReviewStep accessToken={accessToken} profile={profile} />}
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}

