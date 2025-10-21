import SenzaHorizontalIcon from "@landing/logo/SenzaHorizontalIcon";
import SenzaBoxIcon from "@landing/icons/SenzaBoxIcon";
import InstagramIcon from "../icons/InstagramIcon";
import TiktokIcon from "../icons/TikTokIcon";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      <div className="section-landing py-6">
        <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-12 lg:gap-20 pt-8 pb-16">
                <InstagramIcon className="w-6 h-6"  />
                <div className="w-24 h-px bg-white/50 hidden lg:block"></div>
                <SenzaBoxIcon className="w-20" />
                <div className="w-24 h-px bg-white/50 hidden lg:block"></div>
                <TiktokIcon className="w-6 h-6" />
            </div>
        </div>
        <div className="flex flex-col items-center gap-6 border-t border-white/10 pt-6">
            <p className="text-sm font-light">© 2025 Senza. Todos los derechos reservados.</p>
        </div>
      </div>
		</footer>
	);
};

export default Footer;
