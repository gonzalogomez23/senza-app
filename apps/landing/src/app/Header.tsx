import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "../icons/InstagramIcon";
import TiktokIcon from "../icons/TikTokIcon";

const Header = ({ className = "" }) => {
	return (
		<header className={`w-full flex items-center justify-between px-4 lg:px-24 pb-2 pt-6 lg:py-8 ${className}`}>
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
				<p className="text-primary font-handwritten text-3xl hidden lg:block">Búscanos por aquí</p>
				<Image
					src="/vector/arrow-rrss-header.svg"
					alt="arrow"
					width={0}
					height={0}
					className="w-8 h-auto pt-2 mr-2 hidden lg:block"
				/>
				<div className="flex items-center gap-2 px-3">
					<a href="#" className="cursor-pointer p-2">
						<InstagramIcon className="w-8 h-auto text-primary" />
					</a>
					<a href="#" className="cursor-pointer p-2">
						<TiktokIcon className="w-8 h-auto text-primary" />
					</a>
				</div>
			</div>
		</header>
	);
};

export default Header;
