import { Lexend, Allura, Caveat } from "next/font/google";

export const lexend = Lexend({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-lexend",
});

export const allura = Allura({
	subsets: ["latin"],
	weight: "400",
	display: "swap",
	variable: "--font-allura",
});

export const caveat = Caveat({
	subsets: ["latin"],
	weight: "400",
	display: "swap",
	variable: "--font-caveat",
});
