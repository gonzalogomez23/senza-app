import SenzaLogoBox from "@landing/logo/SenzaLogoBox";
import InstagramIcon from "../icons/InstagramIcon";
import TiktokIcon from "../icons/TikTokIcon";

const Footer = () => {
  return (
    <footer>
      <div className="section-landing py-6">
        <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-12 lg:gap-20 pt-8 pb-16">
                <a href="https://www.instagram.com/madebysenza/" aria-label="Instagram" target="_blank" className="cursor-pointer p-2">
                  <InstagramIcon className="w-6 h-6" />
                </a>
                <div className="w-24 h-px bg-foreground/50 hidden lg:block"></div>
                <SenzaLogoBox className="w-20" />
                <div className="w-24 h-px bg-foreground/50 hidden lg:block"></div>
                <a href="#" aria-label="TikTok" target="_blank" className="cursor-pointer p-2">
                  <TiktokIcon className="w-6 h-6" />
                </a>  
            </div>
        </div>
        <div className="flex flex-col items-center gap-6 border-t border-foreground/10 pt-6">
            <p className="text-sm font-light">© 2025 Senza. Todos los derechos reservados.</p>
        </div>
      </div>
		</footer>
	);
};

export default Footer;

