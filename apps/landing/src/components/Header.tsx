"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { InstagramIcon, TikTokIcon, ArrowRrssHeader } from "../icons";

const Header = () => {
	const { scrollY } = useScroll();
	const [isScrolled, setIsScrolled] = useState(false);

	useMotionValueEvent(scrollY, "change", (latest) => {
		setIsScrolled(latest > 0);
	});

	return (
		<header className="fixed z-50 top-0 left-0 w-full p-3 lg:px-6">
			<div
				className={`flex items-center rounded-2xl justify-between mx-auto max-w-full px-4 lg:px-8 py-5 transition-all duration-500 ease-in-out ${isScrolled ? "bg-white/70 backdrop-blur-lg shadow-soft w-7xl" : "w-full"}`}
			>
				<Link href="/" className="px-2">
					<Image
						src="/senza-logotipo.svg"
						alt="Senza logo"
						width={0}
						height={0}
						className="w-24 lg:w-32 h-auto"
						priority
					/>
				</Link>
				<div className="flex items-center gap-8">
					<p className="text-primary font-handwritten text-3xl hidden lg:block">
						Búscanos por aquí
					</p>
					<ArrowRrssHeader className="w-8 h-auto pt-2 mr-2 hidden lg:block text-primary" />
					<div className="flex items-center gap-4">
						<a
							href="https://www.instagram.com/madebysenza/"
							aria-label="Instagram"
							target="_blank"
							rel="noreferrer noopener"
							className="cursor-pointer p-1 lg:p-2"
						>
							<InstagramIcon className="w-6 h-7 text-primary" />
						</a>
						<a
							href="#"
							aria-label="TikTok"
							target="_blank"
							rel="noreferrer noopener"
							className="cursor-pointer p-1 lg:p-2"
						>
							<TikTokIcon className="w-6 h-7 text-primary" />
						</a>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
