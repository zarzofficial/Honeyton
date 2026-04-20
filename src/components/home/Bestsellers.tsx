import { Link } from 'react-router-dom';
import { collectionsData } from '../../data/products';
import { useShop } from '../../context/ShopContext';

// Pick specific bestseller products by their IDs from shared data
const bestsellerItems = [
  { catalog: 'fattening',        id: 'royal-honey-elixir' },
  { catalog: 'slimming',         id: 'botanical-slimming' },
  { catalog: 'hair-care',        id: 'golden-hair-serum' },
  { catalog: 'body-enhancement', id: 'viscous-body-cream' },
  { catalog: 'fattening',        id: 'nutrient-rich-paste' },
].map(({ catalog, id }) => {
  const col = collectionsData.find(c => c.id === catalog);
  const product = col?.products.find(p => p.id === id);
  return product ? { ...product, catalog } : null;
}).filter(Boolean) as (typeof collectionsData[0]['products'][0] & { catalog: string })[];

export function Bestsellers() {
  const { addToCart } = useShop();

  return (
    <section id="bestsellers" className="py-20 px-8 bg-surface relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
          <div>
            <h2 className="font-headline text-4xl font-bold text-on-surface tracking-tight flex items-center flex-wrap gap-3">
              Our Bestsellers
            </h2>
            <p className="font-body text-on-surface-variant mt-2 max-w-lg">Discover our most loved and sought-after golden elixirs.</p>
          </div>
          <div className="flex gap-3">
            <button aria-label="Previous slide" className="w-12 h-12 rounded-full border border-outline/30 flex items-center justify-center text-on-surface hover:bg-surface-container-low hover:border-outline/60 transition-all duration-300 group">
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
            </button>
            <button aria-label="Next slide" className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary/90 hover:shadow-lg transition-all duration-300 group shadow-md">
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-8 px-8 md:mx-0 md:px-0">
          {bestsellerItems.map((item, i) => (
            <Link
              key={i}
              to={`/products/${item.catalog}/${item.id}`}
              className="min-w-[280px] md:min-w-[320px] bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_24px_rgba(27,28,26,0.04)] border border-outline-variant/20 flex flex-col snap-start group hover:shadow-[0_8px_32px_rgba(124,88,0,0.08)] transition-all duration-500 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-5 bg-surface-container-low">
                <img alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={item.img}/>
                <button
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-primary transition-colors shadow-sm z-10"
                >
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                </button>
                {item.badge && (
                  <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 ${item.badge === 'Top Rated' || item.badge === 'Best Seller' ? 'bg-secondary text-on-secondary' : 'bg-surface-container-lowest text-on-surface border border-outline-variant'}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col flex-grow px-1">
                <h3 className="font-headline font-bold text-xl text-on-surface mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="font-body text-sm text-on-surface-variant mb-5 flex-grow">{item.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-headline font-bold text-2xl text-primary">{item.price}</span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(item.catalog, item.id);
                    }}
                    aria-label="Add to cart"
                    className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-semibold text-sm flex items-center gap-2 hover:bg-primary hover:text-on-primary transition-colors duration-300 z-10 relative"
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
