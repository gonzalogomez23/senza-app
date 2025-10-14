export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { requireSession } from "../../lib/auth";
import { api } from "../../lib/api";

export default async function DashboardPage() {
	const { session, accessToken } = await requireSession();
	if (!session || !accessToken) redirect("/auth/signin");

	await api("/auth/bootstrap", accessToken, { method: "POST" });

	const me = await api<{ user: any; profile: any; checklist: any }>("/auth/me", accessToken);

	const checklist = me.checklist ?? { percent: 0 };
	const steps = [
		{ key: "photo", label: "Upload profile photo", done: checklist.photo },
		{ key: "video", label: "Upload intro video", done: checklist.video },
		{ key: "cuisines", label: "Select cuisines", done: checklist.cuisines },
		{ key: "menu", label: "Create a menu", done: checklist.menu },
		{ key: "availability", label: "Set availability", done: checklist.availability },
	];

	return (
		<main className="mx-auto max-w-4xl p-6">
			<h1 className="text-2xl font-semibold">Welcome, {me.user?.name || me.user?.email}</h1>
			<p className="mt-1 text-sm opacity-75">Onboarding {checklist.percent}% complete</p>

			<div className="mt-6 space-y-3">
				{steps.map((s, index) => (
					<a
						key={s.key}
						href={`/professionals/profile-builder?step=${index}`}
						className="block rounded-lg border p-4 hover:bg-muted/30"
					>
						<div className="flex items-center justify-between">
							<div className="font-medium">{s.label}</div>
							<div className={`text-xs ${s.done ? "text-green-600" : "text-amber-600"}`}>
								{s.done ? "Done" : "Pending"}
							</div>
						</div>
					</a>
				))}
			</div>
		</main>
	);
}
