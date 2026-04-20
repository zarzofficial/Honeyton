import { Link } from 'react-router-dom';

export function Categories() {
  const collections = [
    {
      title: "Hair Care",
      desc: "Restorative elixirs for luminous strength.",
      icon: "spa",
      size: "lg:col-span-2 lg:row-span-2",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlwrk3IZ42F6NIXQsiPxNEE9gK1WDwtQ2hdsKYY8BKG98dSX29in6t2m7x51PT0fkXsGGd6jfz2CJvStrwKocDTzx9Xw9-XbNcmXCnzdRSrWzE465Ai1J9XA9ztliwDN4DRL-Z4jXRTrsHFcyGd6UkSgX8bUME9Qqss6NhIQUGpvJHlVi2pvqFLCIxvzyItMwUtfsByZORJpLIRFFZfpO4ZLR6OVhDqZ3UKflRE0Y5nC7R-wCLn3YPiamb-zao0B3DIV6u4ZO5a5o",
    },
    {
      title: "Fattening",
      desc: "Rich, nutrient-dense natural honey blends.",
      icon: "psychiatry",
      size: "lg:col-span-1 lg:row-span-1",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyW-t0hwbYXe5Qcmoar3mLaQlZo9vEYXR9MZAfg2GehWUtsd5rMpesZfqhG_rUwIFNZfXJOOoWT8SnUUvuHdDpJ8cDilGJ8efMfzrcLRRDALUD1VFMHQvsfScP0Rv1I9rzwHPwG5u6eFg07QJC8WRMWUZNZlDPPcFnrGQLtp0QaoL67WAmqVABOgmrOPNKRQu08Tfp-g43bAwzcGbpVpYQzj--gRf69G3N9N0mv-pFLEeiRNP_uVmFpxGRVPB0oj8CO34KonDOy-E",
    },
    {
      title: "Slimming",
      desc: "Purifying botanical formulations.",
      icon: "local_florist",
      size: "lg:col-span-1 lg:row-span-1",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6HCQjP44B5tlFS75LYBj6RJeKfUGjynrdEziy7eKp819fo8yV2tuCE3ln3FkQ2TO_qAGfG5qdhu7n_wzYKUO8NqGi8M8rgb3HFCsU7jRPVdw4G2ra1wjZjIecGytWBSfEdHc0z5I2VUSrh6s3R3_DtOqoiI6YZNmsPFSt8lVMO7815YZJu7fbAIQmESp-Br5Yc69i2Nng7OKvnQZcQRw0jqnhIZF5ly9bliWeoewGwWVGZPAzipSpIUnuxJV1uXbSGqWBLg3H6lE",
    },
    {
      title: "Body Enhancement",
      desc: "Sculpt and nourish with golden brilliance.",
      icon: "auto_awesome",
      size: "lg:col-span-2 lg:row-span-1",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgrTN0UF6wFVhLaj21PilZhtk8oP-Tmq36U8w7rBbAa0lwmQ87TH03W5oMKCcDg8q8dSx8N7UNmmtU2FoDuSvrEC8-auqmIERmHg9ZNt_piLrneJfr0B3XpP7PxNzo4wyrzQLQbSPZdPBvbo4Ace5Hj7JKEAvzc2n_acaJkWMmi5_ktVWyEzzQOKxZyugHBgnA42ehDc67raR2Y7XXCUfAsTqfXE6JMdKvsrYRoQicMRD4s_sEZ7KFSoM--4FsaiVJ1w1hXh9Wqps",
    }
  ];

  return (
    <section className="py-16 px-8 bg-surface-container-low relative">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div>
            <h2 className="font-headline text-5xl font-extrabold text-on-surface tracking-tight mb-2">Curated Care</h2>
            <p className="font-body text-on-surface-variant text-lg max-w-lg">Tailored formulations blending ancient wisdom with modern botanical science.</p>
          </div>
          <Link className="font-body font-semibold text-primary hover:text-primary-container transition-colors border-b-2 border-primary/30 hover:border-primary pb-1 group flex items-center gap-2" to="/products">
            Discover All <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">east</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px] lg:auto-rows-[240px]">
          {collections.map((item, idx) => (
            <Link key={idx} to={`/products#${item.title.toLowerCase().replace(' ', '-')}`} className={`relative rounded-3xl overflow-hidden group bg-surface-container-lowest shadow-md hover:shadow-2xl transition-all duration-700 block ${item.size}`}>
              <img alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" src={item.img} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full flex flex-col justify-end h-full">
                <div className="md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </div>
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-white tracking-wide">{item.title}</h3>
                  </div>
                  <p className="font-body text-white text-sm md:text-lg opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 md:delay-100 mb-2 drop-shadow-md">
                    {item.desc}
                  </p>
                  <div className="absolute bottom-6 right-6 md:right-8 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-500 md:translate-x-4 group-hover:translate-x-0">
                    <span className="material-symbols-outlined text-white text-2xl md:text-3xl">arrow_outward</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
