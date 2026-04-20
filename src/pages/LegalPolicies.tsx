export default function LegalPolicies() {
  return (
    <div className="flex-grow pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto w-full">
      {/* Header Section */}
      <div className="mb-10 text-center">
        <h1 className="text-5xl md:text-6xl font-headline font-bold text-primary tracking-tight mb-4">Legal Information</h1>
        <p className="text-on-surface-variant text-lg">Policies governing your experience with Honeyton Amber Atelier.</p>
      </div>

      {/* Content Container with soft tonal layering */}
      <div className="bg-surface-container-low rounded-xl p-8 md:p-12 shadow-[0px_12px_32px_rgba(27,28,26,0.06)] relative overflow-hidden">
        {/* Subtle Honeycomb Watermark (Decorative) */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNlNGUyZGUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjEgMTZsLTYgM0w5IDE2di02bDYtM2w2IDN6Ii8+PC9zdmc+')] opacity-20 transform rotate-12 -translate-y-1/4 translate-x-1/4 pointer-events-none bg-repeat space-x-4"></div>
        <div className="space-y-16 relative z-10">
          
          {/* Privacy Policy Section */}
          <section>
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 border-b-2 border-outline-variant/30 pb-4">Privacy Policy</h2>
            <div className="space-y-8 text-on-surface-variant leading-relaxed">
              <div>
                <h3 className="text-xl font-headline font-semibold text-on-surface mb-3">1. Data Collection</h3>
                <p>We collect personal information necessary to provide our services, process your orders, and enhance your shopping experience. This includes, but is not limited to, your name, shipping address, email address, and payment details when you place an order or interact with our atelier.</p>
              </div>
              <div>
                <h3 className="text-xl font-headline font-semibold text-on-surface mb-3">2. Use of Cookies</h3>
                <p>Honeyton uses cookies and similar tracking technologies to analyze trends, administer the website, track users’ movements around the site, and to gather demographic information about our user base as a whole. You can control the use of cookies at the individual browser level.</p>
              </div>
              <div>
                <h3 className="text-xl font-headline font-semibold text-on-surface mb-3">3. User Rights</h3>
                <p>You have the right to access, correct, or delete your personal data. You may also object to the processing of your data or request data portability. To exercise these rights, please contact our privacy team.</p>
              </div>
            </div>
          </section>

          {/* Shipping Policy Section */}
          <section>
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 border-b-2 border-outline-variant/30 pb-4">Shipping Policy</h2>
            <div className="space-y-8 text-on-surface-variant leading-relaxed">
              <div>
                <h3 className="text-xl font-headline font-semibold text-on-surface mb-3">Delivery within the UAE</h3>
                <p>We are proud to offer nationwide delivery across the United Arab Emirates, including Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah. Every order is handled with the utmost care to ensure the integrity of our amber honey upon arrival.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div className="bg-surface rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4 text-primary">
                    <span className="material-symbols-outlined">local_shipping</span>
                    <h4 className="font-headline font-semibold">Standard Delivery</h4>
                  </div>
                  <p className="text-sm">2-4 business days.</p>
                  <p className="font-semibold text-on-surface mt-2">25 AED</p>
                </div>
                <div className="bg-surface rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4 text-primary">
                    <span className="material-symbols-outlined">bolt</span>
                    <h4 className="font-headline font-semibold">Express Delivery</h4>
                  </div>
                  <p className="text-sm">Next day delivery (Dubai only, orders before 12 PM).</p>
                  <p className="font-semibold text-on-surface mt-2">50 AED</p>
                </div>
              </div>
            </div>
          </section>

          {/* Returns & Refunds Section */}
          <section>
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 border-b-2 border-outline-variant/30 pb-4">Returns & Refunds</h2>
            <div className="space-y-8 text-on-surface-variant leading-relaxed">
              <p>Due to the artisanal and consumable nature of our products, we generally do not accept returns. However, if your order arrives damaged or if there is an error on our part, please contact our concierge within 48 hours of receipt. We will gladly arrange for a replacement or a full refund upon verification of the issue.</p>
              <p>Refunds will be processed to the original method of payment within 7-10 business days.</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
