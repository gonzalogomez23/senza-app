"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import InstagramIcon from "../icons/InstagramIcon";
import TiktokIcon from "../icons/TikTokIcon";
import ArrowRrssHeader from "../icons/ArrowRrssHeader";

const Header = () => {
	const { scrollY } = useScroll();
	const [isScrolled, setIsScrolled] = useState(false);

	useMotionValueEvent(scrollY, "change", (latest) => {
		setIsScrolled(latest > 0);
	});

	return (
		<header className="fixed z-50 top-0 left-0 w-full py-2 px-4 lg:py-4 lg:px-8">
			<div
				className={`flex items-center rounded-xl md:rounded-3xl justify-between mx-auto max-w-full px-4 lg:px-12 py-4 lg:py-6 transition-all duration-500 ease-in-out ${isScrolled ? "bg-white/70 backdrop-blur-lg shadow-soft w-[1440px]" : "w-full"}`}
			>
				<div className="px-3">
					<Link href="/">
						<Image
							src="/senza-horizontal.svg"
							alt="Senza logo"
							width={0}
							height={0}
							className="w-40 lg:w-52 h-auto"
							priority
						/>
					</Link>
				</div>
				<div className="flex items-center gap-8">
					<p className="text-primary font-handwritten text-3xl hidden lg:block">
						Búscanos por aquí
					</p>
					<ArrowRrssHeader className="w-8 h-auto pt-2 mr-2 hidden lg:block text-primary" />
					<div className="flex items-center gap-2">
						<a href="#" className="cursor-pointer p-2">
							<InstagramIcon className="w-8 h-9 text-primary" />
						</a>
						<a href="#" className="cursor-pointer p-2">
							<TiktokIcon className="w-8 h-9 text-primary" />
						</a>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
