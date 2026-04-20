import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collectionsData } from '../data/products';
import { useShop } from '../context/ShopContext';

export default function ProductDetails() {
  const navigate = useNavigate();
  const { catalog, productId } = useParams<{ catalog: string; productId: string }>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'how-to'>('description');
  const [didAddToCart, setDidAddToCart] = useState(false);
  const { addToCart } = useShop();

  // Ensure scroll is at top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  // Find the exact product
  const collection = collectionsData.find(c => c.id === catalog);
  const product = collection?.products.find(
    p => p.id === productId || encodeURIComponent(p.title.toLowerCase().replace(/ /g, '-')) === productId
  );

  const handleAddToCart = () => {
    if (!collection || !product) {
      return;
    }

    addToCart(collection.id, product.id, quantity);
    setDidAddToCart(true);
    window.setTimeout(() => setDidAddToCart(false), 1800);
  };

  const handleBuyNow = () => {
    if (!collection || !product) {
      return;
    }

    addToCart(collection.id, product.id, quantity);
    navigate('/cart');
  };

  if (!product || !collection) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-surface w-full">
        <h1 className="font-headline text-3xl font-bold text-on-surface mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary font-bold hover:underline">Return to Products</Link>
      </div>
    );
  }

  return (
    <div className="flex-grow pt-24 pb-16 bg-surface min-h-screen relative overflow-hidden w-full">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 hidden md:block">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-[-10%] w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Breadcrumb Navigation */}
        <div className="flex justify-center md:justify-start mb-8 text-xs font-bold uppercase tracking-widest text-on-surface-variant gap-2 items-center">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="text-outline-variant/60">/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          <span className="text-outline-variant/60">/</span>
          <Link to={`/products#${collection.id}`} className="hover:text-primary transition-colors">{collection.title}</Link>
          <span className="text-outline-variant/60">/</span>
          <span className="text-primary">{product.title}</span>
        </div>

        {/* Main Product Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start mb-24">
          
          {/* Left: Product Image */}
          <div className="w-full relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 to-amber-500/5 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-surface-container-low shadow-[0_24px_64px_rgba(27,28,26,0.08)] border border-outline-variant/20">
              <img 
                src={product.img} 
                alt={product.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              {product.badge && (
                <span className={`absolute top-6 left-6 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm ${product.badge === 'Top Rated' || product.badge === 'Best Seller' ? 'bg-secondary text-on-secondary' : 'bg-surface-container-lowest text-on-surface border border-outline-variant'}`}>
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col h-full pt-4 md:pt-10">
            <h1 className="font-headline text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface mb-2 leading-tight">
              {product.title}
            </h1>
            <p className="font-body text-xl text-on-surface-variant font-medium mb-6">
              {product.desc}
            </p>

            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-outline-variant/20">
              <span className="font-headline text-3xl font-bold text-primary">{product.price}</span>
            </div>

            <p className="font-body text-on-surface-variant leading-relaxed mb-10 text-lg">
              {product.longDesc || "Expertly crafted to provide rapid absorption and high botanical efficacy. Discover a revitalized state."}
            </p>

            {/* Quantity and Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex items-center justify-between border border-outline-variant/50 rounded-full px-6 py-4 sm:w-1/3 bg-surface-container-lowest">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-on-surface-variant hover:text-primary transition-colors font-bold text-xl leading-none"
                >
                  -
                </button>
                <span className="font-headline font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-on-surface-variant hover:text-primary transition-colors font-bold text-xl leading-none"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-primary to-amber-600 text-on-primary font-bold font-headline rounded-full py-4 px-8 text-lg shadow-[0_8px_24px_rgba(202,151,45,0.3)] hover:shadow-[0_12px_32px_rgba(202,151,45,0.4)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
                type="button"
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                {didAddToCart ? 'Added to Cart' : 'Add to Cart'}
              </button>
            </div>
            
            <button
              className="w-full border border-primary text-primary font-bold font-headline rounded-full py-4 mb-10 hover:bg-primary/5 transition-colors"
              onClick={handleBuyNow}
              type="button"
            >
              Buy Now
            </button>

            {/* Collapsible Info Tabs */}
            <div className="flex flex-col">
              {/* Tabs header */}
              <div className="flex gap-8 border-b border-outline-variant/30 mb-6">
                {[
                  { id: 'description', label: 'Details' },
                  { id: 'ingredients', label: 'Ingredients' },
                  { id: 'how-to', label: 'How to Use' }
                ].map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-3 font-bold text-sm tracking-wider uppercase transition-colors relative ${
                      activeTab === tab.id ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full"></span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tabs content */}
              <div className="min-h-[100px] font-body text-on-surface-variant text-sm leading-relaxed">
                {activeTab === 'description' && (
                  <p>Our formulas merge the wisdom of traditional apiculture with modern botanical science. Formulated for maximum bioavailability.</p>
                )}
                {activeTab === 'ingredients' && (
                  <ul className="list-disc pl-5 space-y-2">
                    {product.ingredients?.map((ing, idx) => (
                      <li key={idx}><span className="font-medium text-on-surface">{ing}</span></li>
                    )) || <li>Proprietary Honey Blend</li>}
                  </ul>
                )}
                {activeTab === 'how-to' && (
                  <p>{product.howToUse || "See packaging for specific application details."}</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
