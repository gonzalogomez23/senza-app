import { CSSProperties } from "react";
import {
	Body,
	Container,
	Head,
	Hr,
	Html,
	Link,
	Preview,
	Section,
	Text,
} from "@react-email/components";

type Props = {
	brandName: string;
	email: string;
	websiteUrl: string;
};

export default function WaitlistConfirmationEmail({ brandName, email, websiteUrl }: Props) {
	const year = new Date().getFullYear();

	return (
		<Html>
			<Head />
			<Preview>{`¡Estás en la lista de espera de ${brandName}!`}</Preview>
			<Body style={styles.body}>
				<Container style={styles.container}>
					<Section style={styles.card}>
						<Text style={styles.h1}>Ya estás en la lista 🎉</Text>
						<Text style={styles.p}>
							¡Hola! Hemos recibido una solicitud para añadir <b>{email}</b> a la lista de espera de{" "}
							{brandName}.
						</Text>
						<Text style={styles.p}>
							¡Listo! Ya estás oficialmente en la lista de espera. Te escribiremos en cuanto abramos
							el acceso.
						</Text>
						<Hr style={styles.hr} />
						<Text style={styles.p}>¿Qué ocurre ahora?</Text>
						<ul style={styles.ul}>
							<li>Te enviaremos novedades tempranas, plazos e invitaciones.</li>
							<li>
								El acceso prioritario será para los primeros en registrarse y quienes nos
								recomienden.
							</li>
						</ul>
						<Text style={styles.p}>
							Más información en nuestro sitio:{" "}
							<Link style={styles.link} href={websiteUrl}>
								{websiteUrl}
							</Link>
						</Text>
					</Section>
					<Section style={styles.footer}>
						<Text style={styles.footerText}>
							© {year} {brandName}. Todos los derechos reservados.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

const styles: Record<string, CSSProperties> = {
	body: {
		backgroundColor: "#f6f9fc",
		margin: 0,
		padding: 0,
		fontFamily:
			'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji"',
		color: "#111827",
	},
	container: {
		width: "100%",
		maxWidth: 600,
		margin: "0 auto",
		padding: "0 20px 40px",
	},
	card: {
		backgroundColor: "#ffffff",
		borderRadius: 12,
		border: "1px solid #e5e7eb",
		padding: 24,
		marginTop: 16,
	},
	h1: {
		fontSize: 24,
		lineHeight: "28px",
		fontWeight: 700,
		margin: "0 0 12px",
	},
	p: {
		fontSize: 14,
		lineHeight: "22px",
		margin: "0 0 12px",
	},
	button: {
		display: "inline-block",
		padding: "12px 18px",
		borderRadius: 10,
		color: "#ffffff",
		textDecoration: "none",
		fontWeight: 600,
		margin: "8px 0 4px",
	},
	hr: {
		borderColor: "#e5e7eb",
		margin: "16px 0",
	},
	ul: {
		paddingLeft: 18,
		marginTop: 0,
		marginBottom: 12,
		fontSize: 14,
		lineHeight: "22px",
	},
	link: {
		color: "#2563eb",
		textDecoration: "underline",
	},
	footer: {
		textAlign: "center",
		paddingTop: 12,
	},
	footerText: {
		fontSize: 12,
		color: "#6b7280",
	},
};
