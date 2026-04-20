import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#11100E] text-[#D8D4CF] w-full mx-auto rounded-none transition-colors duration-200 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-12 pt-6 md:pt-10 pb-6 md:pb-8">
        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-8 pb-4 md:pb-8">
          <div className="col-span-1 flex flex-col gap-2 md:gap-5 text-center md:text-left items-center md:items-start">
            <Link to="/" className="inline-block hover:opacity-80 transition-opacity">
              <span className="text-xl md:text-2xl font-extrabold uppercase tracking-[0.2em] font-headline bg-gradient-to-r from-primary via-amber-200 to-primary bg-clip-text text-transparent">
                Honeyton
              </span>
            </Link>
            <p className="font-body text-xs md:text-sm text-[#878073] max-w-xs md:max-w-none">
              Ethically sourced, slowly refined. The absolute zenith of liquid gold, curated for the discerning individual.
            </p>
          </div>

          <div className="col-span-1 flex flex-col gap-2 md:gap-4 font-body text-xs md:text-sm text-center md:text-left items-center md:items-start">
            <h4 className="font-headline font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase text-primary mb-0 md:mb-2 text-opacity-80">Explore</h4>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/products">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Collections
            </Link>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/about">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Our Story
            </Link>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/contact-us">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Contact Concierge
            </Link>
          </div>

          <div className="col-span-1 flex flex-col gap-2 md:gap-4 font-body text-xs md:text-sm text-center md:text-left items-center md:items-start">
            <h4 className="font-headline font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase text-primary mb-0 md:mb-2 text-opacity-80">Legal</h4>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/legal-policies">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Terms of Service
            </Link>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/legal-policies">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Shipping Policy
            </Link>
            <Link className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" to="/legal-policies">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Privacy Policy
            </Link>
          </div>

          <div className="col-span-1 flex flex-col gap-2 md:gap-4 font-body text-xs md:text-sm text-center md:text-left items-center md:items-start">
            <h4 className="font-headline font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase text-primary mb-0 md:mb-2 text-opacity-80">Social</h4>
            <a className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" href="#">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Instagram
            </a>
            <a className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" href="#">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Pinterest
            </a>
            <a className="text-[#878073] hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2 group w-fit" href="#">
              <span className="hidden md:block w-0 h-px bg-primary transition-all group-hover:w-3"></span>
              Journal
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-2 md:pt-4">
          <p className="font-body text-[10px] md:text-xs text-[#5C564A] text-center w-full">
            © {new Date().getFullYear()} Honeyton. The Viscous Luxe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
