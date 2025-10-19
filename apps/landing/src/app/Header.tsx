import Image from "next/image";
import Link from "next/link";

const Header = ({ className = "" }) => {
	return (
		<header className={`w-full flex items-center justify-between px-4 lg:px-24 py-8 ${className}`}>
			<div className="px-3">
				<Link href="/">
					<Image
						src="/senza-horizontal.svg"
						alt="Senza logo"
						width={0}
						height={0}
						className="w-52 h-auto"
						priority
					/>
				</Link>
			</div>
			<div className="flex items-center gap-8">
				<p className="text-primary font-handwritten text-3xl">Búscanos por aquí</p>
				<Image
					src="/vector/arrow-rrss-header.svg"
					alt="arrow"
					width={0}
					height={0}
					className="w-8 h-auto pt-2 mr-2"
				/>
				<a href="#" className="cursor-pointer">
					<Image
						src="/icons/instagram.svg"
						alt="Instagram icon"
						width={0}
						height={0}
						className="w-8 h-auto"
					/>
				</a>
				<a href="#" className="cursor-pointer">
					<Image
						src="/icons/tiktok.svg"
						alt="TikTok icon"
						width={0}
						height={0}
						className="w-8 h-auto"
					/>
				</a>
			</div>
		</header>
	);
};

export default Header;
