import Script from "next/script";
import { lexend, allura, caveat } from "../lib/fonts";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { APP } from "./seo.config";
import Header from "../components/Header";
import Footer from "../components/Footer";

const GA_ID = process.env.GA_MEASUREMENT_ID!;

export const metadata: Metadata = {
	metadataBase: new URL(APP.url),
	title: {
		default: `${APP.name} - ${APP.slogan}`,
		template: `%s - ${APP.name}`,
	},
	description: APP.slogan,
	applicationName: APP.name,
	keywords: ["private chef", "chef", "private", "chef", "senza", "privado", "privado chef"],
	authors: [{ name: APP.name, url: APP.url }],
	creator: APP.name,
	publisher: APP.name,
	category: "food, restaurant, catering, private chef, senza, privado, privado chef",
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		url: "/",
		siteName: APP.name,
		title: `${APP.name} - ${APP.slogan}`,
		description: APP.slogan,
		images: [{ url: "/og-image.png", width: 1200, height: 630, alt: APP.name }],
	},
	twitter: {
		card: "summary_large_image",
		site: APP.twitter,
		images: ["/og-image.png"],
		creator: APP.twitter,
	},
	robots: { index: true, follow: true },
	icons: {
		icon: "/favicon.ico",
		shortcut: "/favicon.ico",
		apple: "/apple-touch-icon.png",
	},
};

const isProd = process.env.NODE_ENV === "production";
if (!isProd) {
	metadata.robots = { index: false, follow: false };
}

export function organizationLd() {
	return {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "Private Chef",
		url: process.env.NEXT_PUBLIC_SITE_URL!,
		logo: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png`,
		sameAs: ["https://twitter.com/your_handle", "https://www.linkedin.com/company/your_company"],
	};
}

export function websiteLd() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "Private Chef",
		url: process.env.NEXT_PUBLIC_SITE_URL!,
		potentialAction: {
			"@type": "SearchAction",
			target: `${process.env.NEXT_PUBLIC_SITE_URL}/search?q={search_term_string}`,
			"query-input": "required name=search_term_string",
		},
	};
}

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${allura.variable} ${lexend.variable} ${caveat.variable}`}
		>
			<head>
				<title>{APP.name}</title>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd()) }}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd()) }}
				/>
			</head>
			<body className="min-h-screen font-sans">
				<Script
					src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
					strategy="afterInteractive"
				/>
				<Script id="ga4-init" strategy="afterInteractive">
					{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { send_page_view: true });
          `}
				</Script>
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
