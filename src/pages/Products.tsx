import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { collectionsData } from '../data/products';
import { useShop } from '../context/ShopContext';

function ProductSlider({ collection }: { collection: typeof collectionsData[0] }) {
  const { addToCart } = useShop();

  return (
    <section id={collection.id} className="scroll-mt-20 py-6 md:py-8 px-8 border-t border-outline-variant/20 relative overflow-hidden group/section">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-4 md:mb-6 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-12 h-[2px] bg-gradient-to-r from-primary to-transparent rounded-full"></span>
              <span className="text-primary font-bold text-sm tracking-widest uppercase opacity-90">Curated</span>
            </div>
            <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-on-surface to-on-surface-variant tracking-tight mb-2 pb-1">
              {collection.title}
            </h2>
            <p className="font-body text-on-surface-variant max-w-xl leading-relaxed">{collection.desc}</p>
          </div>
          <div className="flex gap-3 transition-opacity duration-300">
            <button aria-label="Previous slide" className="w-10 h-10 rounded-full border border-outline/30 flex items-center justify-center text-on-surface hover:bg-surface-container-low hover:border-outline/60 transition-all duration-300">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <button aria-label="Next slide" className="w-10 h-10 rounded-full border border-outline/30 flex items-center justify-center text-on-surface hover:bg-surface-container-low hover:border-outline/60 transition-all duration-300">
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
        
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-6 -mx-8 px-8 md:mx-0 md:px-0">
          {collection.products.map((item, i) => (
            <Link to={`/products/${collection.id}/${item.id || encodeURIComponent(item.title.toLowerCase().replace(/ /g, '-'))}`} key={i} className="w-[220px] min-w-[220px] md:w-[240px] md:min-w-[240px] bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_24px_rgba(27,28,26,0.04)] border border-outline-variant/20 flex flex-col snap-start group hover:shadow-[0_8px_32px_rgba(124,88,0,0.08)] transition-all duration-500 hover:-translate-y-1 block cursor-pointer">
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container-low">
                <img alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={item.img}/>
                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); /* Add to wishlist logic */ }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-primary transition-colors shadow-sm z-10"
                >
                  <span className="material-symbols-outlined text-[18px]">favorite</span>
                </button>
                {item.badge && (
                  <span className={`absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider z-10 ${item.badge === 'Top Rated' ? 'bg-secondary text-on-secondary' : 'bg-surface-container-lowest text-on-surface border border-outline-variant'}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col flex-grow px-1">
                <h3 className="font-headline font-bold text-lg text-on-surface mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="font-body text-sm text-on-surface-variant mb-3 flex-grow">{item.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-headline font-bold text-xl text-primary">{item.price}</span>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(collection.id, item.id);
                    }}
                    aria-label="Add to cart" 
                    className="px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-semibold text-xs flex items-center gap-2 hover:bg-primary hover:text-on-primary transition-colors duration-300 z-10 relative"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Products() {
  const { hash } = useLocation();

  useEffect(() => {
    // 1. Force screen to be instantly at the top so the animation starting point is clear
    window.scrollTo(0, 0);

    // 2. If a hash exists, animate down to it after a brief pause
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 400); // 400ms delay to make it feel cinematic
    }
  }, [hash]);

  return (
    <div className="flex-grow pt-16 bg-surface min-h-screen flex flex-col">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 mb-4 md:mb-8 md:mt-2">
        {/* Mobile View */}
        <div className="md:hidden text-center">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-primary to-amber-700 pb-2">
            Our Collections
          </h1>
          <p className="font-body text-on-surface-variant text-lg mx-auto">
            Explore our fully curated selections, hand-crafted to elevate your wellness and beauty rituals. Each collection is meticulously formulated.
          </p>
        </div>

        {/* Desktop View */}
        <div className="hidden md:flex flex-col items-center text-center max-w-4xl mx-auto pt-2 pb-4">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-primary/40"></span>
            <span className="font-label text-sm uppercase tracking-[0.25em] text-primary/80 font-bold">The Archives</span>
            <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-primary/40"></span>
          </div>
          <h1 className="font-headline text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-primary to-amber-700 tracking-tight mb-4 pb-1">
            Our Collections
          </h1>
          <p className="font-body text-on-surface-variant text-xl leading-relaxed max-w-2xl mx-auto">
            Explore our fully curated selections, hand-crafted to elevate your wellness and beauty rituals. Each collection is meticulously formulated.
          </p>
        </div>
      </div>
      
      {/* Individual Collection Sliders */}
      <div className="mt-4 bg-surface-container-lowest flex-grow">
        {collectionsData.map((collection, idx) => (
          <ProductSlider key={idx} collection={collection} />
        ))}
      </div>

      {/* Brand Promises Banner */}
      <section className="py-10 px-6 lg:px-12 bg-surface border-t border-outline-variant/20">
        <div className="max-w-screen-xl mx-auto flex flex-wrap justify-center gap-12 md:gap-24 opacity-90">
          <div className="flex flex-col items-center text-center gap-3 max-w-[220px]">
            <span className="material-symbols-outlined text-4xl text-primary font-light">eco</span>
            <h3 className="font-headline font-bold text-on-surface text-lg">Ethically Sourced</h3>
            <p className="font-body text-sm text-on-surface-variant">Harvested with deep respect for nature and the bees.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-3 max-w-[220px]">
            <span className="material-symbols-outlined text-4xl text-primary font-light">verified_user</span>
            <h3 className="font-headline font-bold text-on-surface text-lg">100% Pure Quality</h3>
            <p className="font-body text-sm text-on-surface-variant">Crafted using only the finest organic ingredients.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-3 max-w-[220px]">
            <span className="material-symbols-outlined text-4xl text-primary font-light">local_shipping</span>
            <h3 className="font-headline font-bold text-on-surface text-lg">Secure Shipping</h3>
            <p className="font-body text-sm text-on-surface-variant">Carefully packaged and delivered worldwide.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
