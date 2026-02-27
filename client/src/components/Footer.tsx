import { Link } from "wouter";
import logoPngPath from "@assets/ChatGPT_Image_Feb_18,_2026,_11_24_17_PM_1772001655815.png";
import icon1 from "@assets/1_1772163877197.png";
import icon2 from "@assets/2_1772163877200.png";
import icon3 from "@assets/3_1772163877202.png";
import icon4 from "@assets/4_1772163877203.png";
import icon5 from "@assets/5_1772163877204.png";

export function Footer() {
  const socialIcons = [
    { src: icon1, alt: "LinkedIn" },
    { src: icon2, alt: "Facebook" },
    { src: icon3, alt: "YouTube" },
    { src: icon4, alt: "Pinterest" },
    { src: icon5, alt: "Instagram" },
  ];

  return (
    <footer className="bg-[#624a41] text-[#fbf6f4] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <img 
              src={logoPngPath} 
              alt="metaworks collective logo" 
              className="w-10 h-10 object-contain brightness-0 invert" 
            />
            <span className="ml-2 font-display text-xl font-semibold tracking-wide">
              metaworks collective
            </span>
          </div>
          <p className="text-[#fbf6f4]/70 max-w-sm text-sm leading-relaxed">
            Empowering organizations through strategic culture resets, leadership alignment, and execution systems that drive real results.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6 text-white">Company</h4>
          <ul className="space-y-4 text-sm text-[#fbf6f4]/80">
            <li>
              <Link href="/" className="hover:text-[#c49099] transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#c49099] transition-colors">Services</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#c49099] transition-colors">About</Link>
            </li>
            <li>
              <Link href="/facilitators" className="hover:text-[#c49099] transition-colors">Facilitators</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6 text-white">Connect</h4>
          <ul className="space-y-4 text-sm text-[#fbf6f4]/80">
            <li>
              <Link href="/contact" className="hover:text-[#c49099] transition-colors">Contact Us</Link>
            </li>
            <li>
              <a href="mailto:hello@metaworks.com" className="hover:text-[#c49099] transition-colors">hello@metaworks.com</a>
            </li>
            <li className="pt-2">
              <div className="flex gap-4">
                {socialIcons.map((icon, i) => (
                  <a key={i} href="#" className="transition-transform hover:scale-110">
                    <img src={icon.src} alt={icon.alt} className="h-8 w-8 object-contain" />
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-xs text-[#fbf6f4]/50 flex flex-col md:flex-row items-center justify-between">
        <p>&copy; {new Date().getFullYear()} metaworks collective. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
