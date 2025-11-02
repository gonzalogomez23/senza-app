import WaitlistConfirmationEmail from "@landing/emails/WaitlistConfirmationEmail";
import WaitlistNewSignupNotification from "@landing/emails/WaitlistNewSignupNotification";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
	const { email } = await req.json();

	await resend.emails.send({
		from: "Senza <admin@send.senzaapp.com>",
		to: ["admin@senzaapp.com"],
		subject: `New user added to the waitlist`,
		react: WaitlistNewSignupNotification({ email, brandName: "Senza" }),
	});

	await resend.emails.send({
		from: "Senza <admin@send.senzaapp.com>",
		to: [email],
		subject: "Hemos recibido tu solicitud — nos pondremos en contacto enseguida",
		react: WaitlistConfirmationEmail({
			brandName: "Senza",
			websiteUrl: "https://senzaapp.com",
			email,
		}),
	});

	return NextResponse.json({ ok: true });
}
