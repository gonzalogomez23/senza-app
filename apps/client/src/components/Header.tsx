"use client";

import { Button } from "@ui/components";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
	return (
		<header className="w-full p-3 lg:px-6">
			<div className="flex items-center justify-between mx-auto max-w-full px-4 lg:px-8 py-5">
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
					<Button variant="outline">
						<Link href="/auth/signin">
							Iniciar sesión
						</Link>
					</Button>
				</div>
			</div>
		</header>
	);
};

export default Header;

