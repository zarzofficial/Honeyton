export function CompareRanges() {
  const ranges = [
    { name: "Hair Care", use: "Daily restorative ritual", benefits: "Fortifies structural vitality", results: "Luminous, resilient tresses" },
    { name: "Fattening", use: "Holistic dietary supplement", benefits: "Supports natural fullness", results: "Balanced, healthy curves" },
    { name: "Slimming", use: "Morning metabolic boost", benefits: "Harmonizes digestion", results: "Refined, sculpted vitality" },
    { name: "Body Enhancement", use: "Nightly rejuvenation regimen", benefits: "Deep cellular nourishment", results: "Radiant, velvety skin" },
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-8 bg-surface relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-screen-xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="font-label text-xs md:text-sm uppercase tracking-[0.25em] text-primary/80 font-bold mb-3 block">Discover Your Match</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface tracking-tight mb-4">Compare Our Ranges</h2>
          <div className="w-16 h-[2px] bg-primary/30 mx-auto mb-4"></div>
          <p className="font-body text-base text-on-surface-variant max-w-xl mx-auto">
            Find the perfect golden elixir mathematically formulated for your unique wellness and beauty journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {ranges.map((r, i) => (
            <div 
              key={i} 
              className="group relative bg-[#FDFBF7]/80 backdrop-blur-xl rounded-[2rem] p-8 md:p-10 flex flex-col overflow-hidden transition-all duration-700 ease-out md:hover:-translate-y-4 md:hover:shadow-[0_30px_60px_-15px_rgba(202,151,45,0.15)] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] border border-white/50"
            >
              {/* Subtle top golden gradient line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[3px] bg-gradient-to-r from-transparent via-primary/60 to-transparent rounded-full opacity-50 md:group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Massive background number watermark */}
              <div className="absolute -top-6 -right-4 font-headline text-[8rem] font-bold text-primary/[0.03] select-none pointer-events-none transition-transform duration-700 md:group-hover:scale-110 md:group-hover:-translate-x-4 md:group-hover:translate-y-4">
                0{i + 1}
              </div>

              <h3 className="relative font-headline text-2xl md:text-3xl font-bold text-primary mb-8 tracking-tight">{r.name}</h3>
              
              <div className="relative space-y-6 flex-grow">
                <div className="transition-all duration-500 md:group-hover:translate-x-2">
                  <h4 className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/70 mb-2">Recommended Use</h4>
                  <p className="font-body text-base text-on-surface font-medium leading-tight">{r.use}</p>
                </div>
                
                <div className="w-full h-px bg-gradient-to-r from-primary/10 to-transparent"></div>
                
                <div className="transition-all duration-500 delay-75 md:group-hover:translate-x-2">
                  <h4 className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/70 mb-2">Key Benefits</h4>
                  <p className="font-body text-base text-on-surface font-medium leading-tight">{r.benefits}</p>
                </div>
                
                <div className="w-full h-px bg-gradient-to-r from-primary/10 to-transparent"></div>
                
                <div className="transition-all duration-500 delay-150 md:group-hover:translate-x-2">
                  <h4 className="font-headline text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/70 mb-2">Expected Results</h4>
                  <p className="font-body text-base text-amber-700 font-semibold leading-tight">{r.results}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
