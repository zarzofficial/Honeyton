
export default function AboutUs() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section: Our Story */}
      <section className="relative w-full min-h-[500px] lg:min-h-[600px] flex items-center justify-center pt-20 pb-12 overflow-hidden">
        <div className="absolute -inset-4 z-0">
          <img alt="Golden sunlight filtering through trees onto wooden beehives in a serene, misty forest clearing" className="w-full h-full object-cover blur-[2px]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg9tE0PpjpvocDss8pWhbQeBVpALON0MNsaCESqb-9ovaQDuFg9bu55t-uuyMeJLqDX-41CFoBEtms8MzpE8qOjHY6-46ZgVbFFoI0_X7Z6RKJBW6IIvtEYW_0mdp-v2JsNG8leFyQvrsDUJMHjR_K-hWFNcqBqIodMY05REljsa41FRFbLjjZdBg-1qYtaAlCvbLu_NFXu9YLQIk44EDEm7eD4rUf1BGj5m4jZBFawg1VoRlYchWrom9St1FKE7Apki0CSoBy-OM"/>
          <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-surface/60 to-background"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center -mt-12">
          <span className="font-label text-sm uppercase tracking-[0.2em] text-primary-container font-semibold mb-6 block">Our Heritage</span>
          <h1 className="font-headline text-[3rem] leading-[1.05] sm:text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tight text-on-background md:leading-[1.05] mb-8">
            Crafted by nature, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-primary to-amber-700">refined by time.</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Born from a deep reverence for the delicate dance between flora and bee, Honeyton began as a whisper in a remote, pristine valley. We don't just harvest honey; we curate an experience of pure, unadulterated luxury.
          </p>
        </div>
      </section>

      {/* The Viscous Luxe Philosophy */}
      <section className="w-full py-16 bg-surface-container-low px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-[0px_24px_48px_rgba(27,28,26,0.08)]">
            <img alt="Close-up of golden honey dripping slowly from a wooden dipper into a ceramic bowl against a soft warm background" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxVRoQ7VQuoKdrZAWR0KlARZtq6wPRHBCEFJaULi64CpSjWUkvWGbFh3XUu1zYa8REL7-5DuHVPldOkrc4IMh21WjvDcNZ6JN7W_mdEPrOaJLALgXTG0amf-VBMhHBilfNfV2b2YwWWQxehXI-pUP0qReWlimnEHot8ZggxJrzWV5bCuER8cCgUCWQFHZclWE5CfHRNebvoVgzp44ValRiZOZcsQnLab1NgHF3yx9E3qQTGJUKiNOb5y_PEeayKVYk0fb4n94UlwE"/>
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <span className="font-label text-sm uppercase tracking-[0.2em] text-secondary font-semibold">Our Philosophy</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-background leading-tight">The Viscous Luxe</h2>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              We believe that true luxury lies in nature's raw essence, untampered and pure. "The Viscous Luxe" is our commitment to preserving the complex tasting notes, the velvety texture, and the ancient wisdom sealed within every drop of our harvest.
            </p>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              It is a tactile experience—the smooth pour, the rich amber hue catching the light, and the lingering finish that speaks of wildflowers and sun-drenched afternoons.
            </p>
          </div>
        </div>
      </section>

      {/* The Honeyton Difference (Bento Grid) */}
      <section className="w-full py-16 bg-background px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-headline text-4xl font-bold text-on-background mb-4">The Honeyton Difference</h2>
            <p className="font-body text-on-surface-variant max-w-2xl mx-auto">The pillars that elevate our liquid gold beyond the ordinary.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <div className="bg-surface-container-low rounded-3xl p-8 col-span-1 md:col-span-2 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiM3YzU4MDAiLz48L3N2Zz4=')]"></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <span className="material-symbols-outlined text-4xl text-primary mb-6">eco</span>
                <div>
                  <h3 className="font-headline text-2xl font-bold text-on-background mb-3">Sustainably Sourced</h3>
                  <p className="font-body text-on-surface-variant">We partner exclusively with apiaries that prioritize biodiversity and soil health, ensuring our footprint is as light as a bee's wing.</p>
                </div>
              </div>
            </div>
            {/* Pillar 2 */}
            <div className="bg-surface-container-highest rounded-3xl p-8 col-span-1 flex flex-col justify-between">
              <span className="material-symbols-outlined text-4xl text-secondary mb-6">hive</span>
              <div>
                <h3 className="font-headline text-xl font-bold text-on-background mb-3">Ethical Beekeeping</h3>
                <p className="font-body text-on-surface-variant text-sm">Our master beekeepers employ gentle, stress-free practices that honor the colony's natural rhythms.</p>
              </div>
            </div>
            {/* Pillar 3 */}
            <div className="bg-primary/5 rounded-3xl p-8 col-span-1 flex flex-col justify-between border border-primary/10">
              <span className="material-symbols-outlined text-4xl text-primary-container mb-6">workspace_premium</span>
              <div>
                <h3 className="font-headline text-xl font-bold text-on-background mb-3">Premium Quality</h3>
                <p className="font-body text-on-surface-variant text-sm">Cold-extracted and never pasteurized, preserving the vital enzymes and complex flavor profiles.</p>
              </div>
            </div>
            {/* Pillar 4 */}
            <div className="bg-surface-container-low rounded-3xl p-8 col-span-1 md:col-span-2 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
                <img alt="Abstract close up of golden honeycomb structure glowing in warm light" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn6tbW9-BWM9IvTo2wSf0hQQ5dzHws48re426uAH5oy0YXd64RpZ-NblkRj8r66joY7Tw72dNU9OrRwpkFuzvBz7VncsyjbDKmNYJwRhxoT16IHMOQPFx15dLTg32NgId1HihWnMW-Eh9Wjx9rSnDjnh9TuDwAyQxS14CnsSOSdtEJzoxaX3OfqxPk0YwLkdwgD0WQZYat231bi1K4_E0nCvuahE3ajZDiRDFmlgWvwgpz54DmB1sf2gvbu7YdhjOXxbnqE5stoQk"/>
              </div>
              <div className="relative z-10 w-full md:w-2/3 flex flex-col h-full justify-between">
                <span className="material-symbols-outlined text-4xl text-secondary mb-6">auto_stories</span>
                <div>
                  <h3 className="font-headline text-2xl font-bold text-on-background mb-3">Ancient Wisdom</h3>
                  <p className="font-body text-on-surface-variant">Drawing upon centuries-old apiculture traditions, we blend heritage techniques with modern refinement to create a truly timeless product.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 bg-surface-container relative overflow-hidden flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 opacity-40 mix-blend-multiply">
          <div className="w-full h-full bg-gradient-to-br from-primary-container/20 to-surface/50"></div>
        </div>
        <div className="relative z-10 max-w-2xl space-y-8">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-background">Experience the Purest Drop</h2>
          <p className="font-body text-lg text-on-surface-variant">Explore our curated collections of artisanal honey, crafted for the discerning palate.</p>
          <button className="mt-8 bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0px_16px_40px_rgba(124,88,0,0.2)] transition-all duration-300 transform hover:-translate-y-1">
            Discover Our Collections
          </button>
        </div>
      </section>
    </div>
  );
}
