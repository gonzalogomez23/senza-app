import { Body, Container, Head, Hr, Html, Preview, Section, Text } from "@react-email/components";
import { CSSProperties, ReactNode } from "react";

type Props = {
	brandName: string;
	email: string;
};

export default function WaitlistNewSignupNotification({ brandName, email }: Props) {
	const created = new Date().toUTCString();

	return (
		<Html>
			<Head />
			<Preview>{`New waitlist signup for ${brandName}`}</Preview>
			<Body style={styles.body}>
				<Container style={styles.container}>
					<Section style={styles.card}>
						<Text style={styles.h1}>New waitlist signup</Text>

						<table style={styles.table} cellPadding={0} cellSpacing={0}>
							<tbody>
								<Tr label="Brand">{brandName}</Tr>
								<Tr label="Email">{email}</Tr>
								{created ? <Tr label="Received at">{created}</Tr> : null}
							</tbody>
						</table>

						<Hr style={styles.hr} />
						<Text style={{ ...styles.p, color: "#6b7280" }}>
							This is an automated notification from your landing page waitlist.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}

function Tr({ label, children }: { label: string; children: ReactNode }) {
	return (
		<tr>
			<td style={styles.kvKey}>{label}</td>
			<td style={styles.kvVal}>{children}</td>
		</tr>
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
		padding: "24px 20px 40px",
	},
	card: {
		backgroundColor: "#ffffff",
		borderRadius: 12,
		border: "1px solid #e5e7eb",
		padding: 24,
	},
	h1: {
		fontSize: 20,
		lineHeight: "24px",
		fontWeight: 700,
		margin: "0 0 12px",
	},
	p: {
		fontSize: 14,
		lineHeight: "22px",
		margin: "0 0 12px",
	},
	table: {
		width: "100%",
		borderCollapse: "collapse",
		fontSize: 14,
	},
	kvKey: {
		width: "38%",
		padding: "8px 0",
		color: "#6b7280",
		verticalAlign: "top",
	},
	kvVal: {
		width: "62%",
		padding: "8px 0",
		fontWeight: 500,
		wordBreak: "break-word",
	},
	hr: {
		borderColor: "#e5e7eb",
		margin: "16px 0",
	},
	link: {
		color: "#2563eb",
		textDecoration: "underline",
	},
};
