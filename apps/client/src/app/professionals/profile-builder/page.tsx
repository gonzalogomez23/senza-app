export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { api } from "../../../lib/api";
import { requireSession } from "../../../lib/auth";
import { Stepper } from "../../../components/Stepper";
import AvailabilityStep from "./_steps/AvailabilityStep";
import CuisinesStep from "./_steps/CuisinesStep";
import MediaStep from "./_steps/MediaStep";
import MenusStep from "./_steps/MenusStep";
import ProfileMetaStep from "./_steps/ProfileMetaStep";
import ReviewStep from "./_steps/ReviewStep";
import { toStepNumber, PROFILE_STEPS } from "./_utils/steps";

type Props = { searchParams?: { step?: string } };

export default async function ProfileBuilderPage({ searchParams }: Props) {
	const { session, accessToken } = await requireSession();
	if (!session) redirect("/auth/signin");

	const step = toStepNumber(searchParams?.step);

	const me = await api("/auth/me", accessToken);
	const profile = await api("/professionals/profile", accessToken);

	return (
		<main className="mx-auto max-w-4xl p-6 space-y-6">
			<header className="space-y-2">
				<h1 className="text-2xl font-semibold">Profile Builder</h1>
				<Stepper />
			</header>
			<section className="rounded-xl border p-4">
				<h2 className="text-lg font-medium">{PROFILE_STEPS[step]}</h2>
				{step === 0 && <ProfileMetaStep accessToken={accessToken} me={me} profile={profile} />}
				{step === 1 && <MediaStep accessToken={accessToken} profile={profile} />}
				{step === 2 && <CuisinesStep accessToken={accessToken} profile={profile} />}
				{step === 3 && <MenusStep accessToken={accessToken} profile={profile} />}
				{step === 4 && <AvailabilityStep accessToken={accessToken} profile={profile} />}
				{step === 5 && <ReviewStep accessToken={accessToken} profile={profile} />}
			</section>
		</main>
	);
}
