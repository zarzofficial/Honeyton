import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../lib/storefront';

const cityOptions = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
];

export default function Checkout() {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
    checkoutDetails,
    updateCheckoutDetails,
  } = useShop();
  const [formData, setFormData] = useState(checkoutDetails);

  if (!cartItems.length) {
    return <Navigate replace to="/cart" />;
  }

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateCheckoutDetails(formData);
    navigate('/checkout/payment');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-16 w-full">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl tracking-tight text-primary font-bold mb-4">Complete Your Order</h1>
        <p className="font-body text-on-surface-variant text-lg max-w-2xl">Please provide your delivery details below. Guests can complete the order directly without creating an account.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 lg:gap-24">
        <section className="w-full">
          <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
            <div className="border-b border-surface-variant pb-2 mb-2">
              <h2 className="font-headline text-xl text-secondary">Delivery Details</h2>
            </div>

            <div className="flex flex-col relative group">
              <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="fullName">Full Name</label>
              <input className="bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface placeholder:text-outline-variant/50 transition-all font-body" id="fullName" name="fullName" onChange={handleChange} placeholder="Jane Doe" required type="text" value={formData.fullName}/>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col relative group">
                <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="whatsappNumber">WhatsApp Number</label>
                <input className="bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface placeholder:text-outline-variant/50 transition-all font-body" id="whatsappNumber" name="whatsappNumber" onChange={handleChange} placeholder="+971 50 000 0000" required type="tel" value={formData.whatsappNumber}/>
              </div>
              <div className="flex flex-col relative group">
                <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="callNumber">Call Number <span className="text-xs font-normal opacity-70">(Optional)</span></label>
                <input className="bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface placeholder:text-outline-variant/50 transition-all font-body" id="callNumber" name="callNumber" onChange={handleChange} placeholder="+971 50 000 0000" type="tel" value={formData.callNumber}/>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col relative group">
                <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="city">City</label>
                <div className="relative">
                  <select className="w-full bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface appearance-none transition-all font-body pr-8 cursor-pointer" id="city" name="city" onChange={handleChange} required value={formData.city}>
                    <option disabled value="">Select an Emirate</option>
                    {cityOptions.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">expand_more</span>
                </div>
              </div>
              <div className="flex flex-col relative group">
                <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="areaName">Area Name</label>
                <input className="bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface placeholder:text-outline-variant/50 transition-all font-body" id="areaName" name="areaName" onChange={handleChange} placeholder="e.g. Downtown Dubai" required type="text" value={formData.areaName}/>
              </div>
            </div>

            <div className="flex flex-col relative group">
              <label className="font-label text-sm text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors" htmlFor="otherDetails">Other Details (Street / Building / Flat)</label>
              <textarea className="bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-2 focus:ring-0 focus:border-b-2 focus:border-primary text-on-surface placeholder:text-outline-variant/50 transition-all font-body resize-none" id="otherDetails" name="otherDetails" onChange={handleChange} placeholder="Apartment 402, Golden Towers..." required rows={3} value={formData.otherDetails}></textarea>
            </div>

            <div className="mt-8">
              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl px-8 py-4 font-headline font-bold text-lg shadow-[0px_12px_32px_rgba(27,28,26,0.06)] hover:shadow-[0px_16px_40px_rgba(27,28,26,0.1)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2" type="submit">
                Continue to Payment securely
                <span className="material-symbols-outlined text-sm">lock</span>
              </button>
            </div>
          </form>
        </section>

        <aside className="w-full">
          <div className="bg-surface-container-low rounded-[1.5rem] p-8 sticky top-32 flex flex-col gap-8">
            <h3 className="font-headline text-2xl text-secondary">Your Bag</h3>
            {cartItems.map((item) => (
              <div key={`${item.collectionId}-${item.id}`} className="flex gap-4 items-center">
                <div className="w-20 h-24 bg-surface-container rounded-lg overflow-hidden shrink-0">
                  <img alt={item.title} className="w-full h-full object-cover" src={item.img}/>
                </div>
                <div className="flex-1">
                  <h4 className="font-headline font-semibold text-on-surface">{item.title}</h4>
                  <p className="font-body text-sm text-on-surface-variant mt-1">Qty: {item.quantity}</p>
                </div>
                <div className="font-body font-medium text-primary">
                  {formatCurrency(item.lineTotal)}
                </div>
              </div>
            ))}
            <hr className="border-surface-variant border-t"/>
            <div className="flex flex-col gap-3 font-body">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Taxes</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-surface-variant">
                <span className="font-headline font-bold text-xl text-on-surface">Total</span>
                <span className="font-headline font-bold text-xl text-primary">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
