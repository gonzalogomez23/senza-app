export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Circle, PartyPopper } from "lucide-react";
import { Button } from "@ui/components";
import { requireSession } from "@client/lib/auth";
import { api } from "@client/lib/api";
import { getNextPendingStep, PROFILE_STEPS } from "../professionals/profile-builder/_utils/steps";

export default async function DashboardPage() {
	const { session, accessToken } = await requireSession();
	if (!session || !accessToken) redirect("/auth/signin");

	await api("/auth/bootstrap", accessToken, { method: "POST" });

	const me = await api<{ user: any; profile: any; checklist: any }>("/auth/me", accessToken);
	const profile = await api<{ displayName?: string | null; publicSlug?: string | null }>("/professionals/profile", accessToken);

	const checklist = me.checklist ?? { percent: 0 };
	const checklistPercent = Math.round(checklist.percent ?? 0);
	
	// Get the next pending step
	const nextStep = getNextPendingStep(
		{
			photo: checklist.photo,
			video: checklist.video,
			cuisines: checklist.cuisines,
			menu: checklist.menu,
			availability: checklist.availability,
		},
		profile
	);
	const nextStepLabel = PROFILE_STEPS[nextStep];
	
	// Get the status of each step
	const stepStatuses = [
		{
			label: "Profile",
			completed: Boolean(profile?.displayName && profile?.publicSlug),
		},
		{
			label: "Media",
			completed: Boolean(checklist.photo && checklist.video),
		},
		{
			label: "Cuisines",
			completed: Boolean(checklist.cuisines),
		},
		{
			label: "Menus",
			completed: Boolean(checklist.menu),
		},
		{
			label: "Availability",
			completed: Boolean(checklist.availability),
		},
		{
			label: "Review",
			completed: checklistPercent === 100,
		},
	];
	
	// Get the message based on the progress
	const isProfileComplete = checklistPercent === 100;
	const hasNoCompletedSteps = checklistPercent === 0;
	const progressMessage = isProfileComplete
		? "¡Felicidades! Has completado tu perfil."
		: `Estás a ${100 - checklistPercent}% de completar tu perfil.`;

	return (
		<main className="flex w-full items-start justify-center px-4 py-6">
			<div className="flex w-full max-w-5xl flex-col gap-10">
				<section className="space-y-3">
					<h1 className="text-4xl font-medium">Tu panel profesional</h1>
					<p className="text-base text-subtle-foreground">
						Hola {me.user?.name || me.user?.email}, {progressMessage} Sigue los pasos para que podamos mostrar tu propuesta con el mejor aspecto posible.
					</p>
				</section>

				<div className="w-full rounded-xl bg-white shadow-soft p-6 lg:p-12">
					<div className="flex flex-col gap-6">
						<div>
							<p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
								Progreso de onboarding
							</p>
							<p className="font-semibold text-foreground mb-1">{checklistPercent}% completado</p>
							<div className="w-full bg-primary/20 rounded-full h-1.5 mt-2">
								<div
									className="bg-primary h-1.5 rounded-full transition-all duration-300"
									style={{ width: `${checklistPercent}%` }}
								/>
							</div>
						</div>

						{!isProfileComplete && (
							<div className="flex flex-col lg:flex-row lg:items-end gap-6">
								<div className="space-y-2">
									{stepStatuses.map((stepStatus, index) => {
										const Icon = stepStatus.completed ? Check : Circle;
										const isNextStep = index === nextStep;
										return (
											<div
												key={stepStatus.label}
												className={`flex items-center gap-3 px-4 ${
													isNextStep ? "" : ""
												}`}
											>
												<Icon
													strokeWidth={3}
													className={`h-4 w-4 shrink-0 ${
														stepStatus.completed
															? "text-primary"
															: "text-muted-foreground"
													}`}
												/>
												<div className="flex-1">
													<p className={`text-base font-medium ${stepStatus.completed ? "text-primary" : "text-muted-foreground"}`}>
														{stepStatus.label}
													</p>
												</div>
											</div>
										);
									})}
								</div>
								<div className="flex w-full justify-end">
									<Link href={`/professionals/profile-builder?step=${nextStep}`}>
										<Button className="w-full sm:w-auto" size="lg">
											{hasNoCompletedSteps ? "Empezar" : `Continuar con ${nextStepLabel}`}
										</Button>
									</Link>
								</div>
							</div>
						)}

						{isProfileComplete && (
							<div className="flex gap-4 items-center text-primary">
								<PartyPopper strokeWidth={1.5} className="h-8 w-8" />
								<p className="text-lg font-medium">
									¡Enhorabuena, ya has completado tu perfil!<br />Ya puedes empezar a disfrutar de las ventajas de ser un profesional de Senza.
								</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</main>
	);
}

