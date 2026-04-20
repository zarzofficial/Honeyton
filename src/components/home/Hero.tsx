

export function Hero() {
  return (
    <section className="relative min-h-[80svh] md:min-h-[100svh] lg:min-h-[800px] flex items-center justify-center overflow-hidden bg-surface pb-0 md:pb-20">
      {/* Absolute Full Width Background */}
      <div className="absolute inset-0 z-0">
        {/* Extra subtle darkness background */}
        <div className="absolute inset-0 bg-black/10"></div>
        <img alt="Premium nutritional supplements and honey-infused health products" className="w-full h-full object-cover opacity-90 object-center mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1pMGn6QxmLCYfh0OiJMuqtJMHxxY8lOsC0rBnwC386Jp5fupXY84radRjzSw-hxr_IPtZfeHjfv0D7g4qn5ExIjLHCrlWDA5azaefT3HTbTPrjymoLXSqRYGA1zKHKHj3VLLKHL6TlcD1aXAiKVy5LxJ3GyiFJ3_hhflmORFi0mKj1wgUE_Kc4Rrpx4PWSiaPqX9rXjrVNQaQWr5pyFEDyxINLAynN29zdz4L_gWT2G3FqjlSVM1v1__erp_rOZQBUSKlgjmPra4" style={{maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)"}}/>
        {/* Gradient that fades exactly into the background color. Applied LAST so no sharp edges! */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent"></div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-8 w-full flex flex-col items-center justify-center -mt-16 md:-mt-24 lg:-mt-32">
        <div className="flex flex-col gap-5 md:gap-6 max-w-3xl text-center items-center w-full">
          {/* Subtle flare effect inside container */}
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="flex flex-col items-center gap-2 md:gap-3 mb-1">
            <span className="w-8 md:w-12 h-[2px] bg-primary/80 md:bg-amber-400/80 mb-1 md:mb-2 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.3)]"></span>
            <span className="font-label text-[10px] md:text-sm uppercase tracking-[0.3em] md:tracking-[0.25em] text-primary/90 md:text-amber-400 font-bold drop-shadow-md">The Viscous Luxe</span>
          </div>
          
          <h1 className="font-headline text-[3rem] leading-[1.05] sm:text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tight text-white drop-shadow-lg md:leading-[1.05]">
            Pure Gold, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-primary to-amber-500">Curated.</span>
          </h1>
          
          <p className="font-body text-sm leading-relaxed sm:text-base md:text-lg text-[#F5F2EB] md:text-stone-200 font-medium md:leading-relaxed max-w-[300px] sm:max-w-md md:max-w-2xl mt-1 md:mt-2 [text-shadow:0_2px_10px_rgba(0,0,0,0.5)] md:drop-shadow-md pb-2 mx-auto">
            Experience the raw, unadulterated essence of nature. Our premium collections are ethically sourced and meticulously refined for the ultimate luxury.
          </p>
          
          <div className="flex justify-center mt-5 md:mt-6 w-full relative z-20 px-2 sm:px-0">
            <button onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })} className="relative overflow-hidden group bg-gradient-to-br from-primary to-amber-700 text-white px-8 py-4 md:px-10 md:py-5 rounded-full font-body font-bold text-sm md:text-lg shadow-[0_12px_30px_rgba(202,151,45,0.4)] hover:shadow-[0_16px_50px_rgba(202,151,45,0.5)] hover:-translate-y-1 transition-all duration-500 flex items-center justify-center gap-2 md:gap-3 w-full sm:w-auto mx-auto max-w-xs sm:max-w-none">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out"></span>
              <span className="relative z-10 flex text-left gap-2 md:gap-3 items-center">
                <span>Explore Our Products</span>
              </span>
              <span className="material-symbols-outlined text-white/80 group-hover:text-white transition-colors relative z-10 ml-0 md:ml-1 text-xl md:text-2xl">arrow_downward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
