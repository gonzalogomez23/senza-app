import { redirect } from "next/navigation";
import { requireSession } from "../../../lib/auth";
import { api } from "../../../lib/api";
import { Stepper } from "../../../components/Stepper";
import ProfileStep from "./_steps/ProfileStep";
import CuisinesStep from "./_steps/CuisinesStep";
import MenusStep from "./_steps/MenusStep";
import AvailabilityStep from "./_steps/AvailabilityStep";
import ReviewStep from "./_steps/ReviewStep";

export default async function ProfileBuilderPage({
	searchParams,
}: {
	searchParams?: { step?: string };
}) {
	const { accessToken } = await requireSession();
	if (!accessToken) redirect("/auth/signin");

	const stepIdx = Number(searchParams?.step ?? 0);
	const me = await api("/auth/me", accessToken);
	const profile = await api("/professionals/profile", accessToken);

	return (
		<main className="mx-auto max-w-4xl p-6 space-y-6">
			<Stepper step={stepIdx} />
			{stepIdx === 0 && <ProfileStep accessToken={accessToken} me={me} profile={profile} />}
			{stepIdx === 1 && <CuisinesStep accessToken={accessToken} profile={profile} />}
			{stepIdx === 2 && <MenusStep accessToken={accessToken} profile={profile} />}
			{stepIdx === 3 && <AvailabilityStep accessToken={accessToken} profile={profile} />}
			{stepIdx === 4 && <ReviewStep accessToken={accessToken} profile={profile} />}
		</main>
	);
}
