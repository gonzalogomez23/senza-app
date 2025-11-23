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

	// TEMPORALMENTE DESACTIVADO PARA DESARROLLO: Permitir acceso manual a cualquier paso
	// Only allow access to the next pending step
	// If trying to access another step, redirect to the next pending step
	// if (requestedStep !== nextPendingStep) {
	// 	redirect(`/professionals/profile-builder?step=${nextPendingStep}`);
	// }

	// Usar el step solicitado directamente (o el siguiente pendiente si no se especifica)
	const step = requestedStep !== null ? requestedStep : nextPendingStep;

	return (
		<main className="flex min-h-screen w-full items-start justify-center pb-6 lg:py-6 px-4">
			<div className="flex w-full max-w-5xl flex-col gap-10">
				<div className="w-full border-none bg-white shadow-soft text-left rounded-3xl space-y-8 p-4 md:p-8">
					<div 
						className="space-y-4 lg:space-y-6 p-6 lg:p-8 border border-border rounded-2xl bg-cover bg-center"
						style={{
							backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0)), url(/bg-profile-builder.svg)'
						}}
					>
						<h1 className="font-medium text-3xl lg:text-4xl">Construye <span className="text-primary text-nowrap">tu perfil</span></h1>
						<p className="text-base">
							Completa cada paso para que podamos presentar tu propuesta con el mejor aspecto posible.
						</p>
					</div>
					<Stepper />
					{step !== PROFILE_STEPS.length - 1 &&
					(<div className="flex gap-2">
							<div className="text-3xl font-medium text-foreground">
								{`${step + 1}.`} {PROFILE_STEPS[step]}
							</div>
							<div className="border-b border-primary flex-grow"></div>
						</div>
					)}
					<div className="">
						{step === 0 && <ProfileMetaStep accessToken={accessToken} me={me} profile={profile} />}
						{step === 1 && <MediaStep accessToken={accessToken} profile={profile} />}
						{step === 2 && <CuisinesStep accessToken={accessToken} profile={profile} />}
						{step === 3 && <MenusStep accessToken={accessToken} profile={profile} />}
						{step === 4 && <AvailabilityStep accessToken={accessToken} profile={profile} />}
						{step === 5 && <ReviewStep accessToken={accessToken} profile={profile} />}
					</div>
				</div>
			</div>
		</main>
	);
}

