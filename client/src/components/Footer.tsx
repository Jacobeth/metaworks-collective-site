import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#624a41] text-[#fbf6f4] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-sm bg-[#904a51] text-white font-display font-bold text-lg">
              m
            </div>
            <div className="flex items-center justify-center w-8 h-8 rounded-sm bg-[#c49099] text-white font-display font-bold text-lg">
              w
            </div>
            <span className="ml-2 font-display text-xl font-semibold tracking-wide">
              meta works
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
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-6 text-white">Connect</h4>
          <ul className="space-y-4 text-sm text-[#fbf6f4]/80">
            <li>
              <Link href="/contact" className="hover:text-[#c49099] transition-colors">Contact Us</Link>
            </li>
            <li>
              <a href="#" className="hover:text-[#c49099] transition-colors">LinkedIn</a>
            </li>
            <li>
              <a href="mailto:hello@metaworks.com" className="hover:text-[#c49099] transition-colors">hello@metaworks.com</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-xs text-[#fbf6f4]/50 flex flex-col md:flex-row items-center justify-between">
        <p>&copy; {new Date().getFullYear()} Meta Works Consulting. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
