import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  createWhatsAppUrl,
  supportEmail,
  supportPhoneDisplay,
  supportPhoneHref,
} from '../data/contact';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setIsSubmitted(false);
  };

  const visitorWhatsAppMessage = createWhatsAppUrl(
    `Contact request from ${formData.name || 'Visitor'}\nEmail: ${formData.email || 'Not provided'}\nSubject: ${formData.subject || 'General inquiry'}\nMessage: ${formData.message || 'Hello Honeyton.'}`,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="flex-grow">
      <section className="relative pt-20 pb-16 px-6 lg:px-12 overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <img alt="Honeyton Aesthetic" className="w-full h-full object-cover opacity-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEU9E0pBzU3wP4iowfajQJ354n19sAArAy2DHQ5dr0H5HIG5FXHz28I9qiM6liB54HvPbnjJqiYxRoeDJQKOZe9ti3C5NcQsY-cDb5l_5ErCyO0tyvpxXZmKUiOnuzX6JBOX670LycWGtZn9IBLy2JCWBdOCBruDQN47ydpVUASivJLhZTx9uGcHvkdCmhtMlLnzUK16R3gXogxDetBHKgJzNb7_CCYzAI-gnOgaYZqb5sQ9cb2yOR6W1ilMY3ET3bf85SzHbBXzI"/>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="font-headline text-secondary tracking-widest text-sm uppercase mb-4 block font-semibold">Get in Touch</span>
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-on-surface mb-6 tracking-tight">We'd Love to Hear From You</h1>
          <p className="font-body text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Whether you have a question about our exquisite collections, need assistance with an order, or simply want to connect, our dedicated team is here to provide you with a truly personalized experience.
          </p>
        </div>
      </section>

      <section className="px-6 lg:px-12 pb-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative -mt-16 z-20">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0px_12px_32px_rgba(27,28,26,0.06)] relative overflow-hidden group">
              <div className="absolute -right-24 -top-24 w-64 h-64 bg-primary-fixed/20 rounded-full blur-3xl group-hover:bg-primary-fixed/30 transition-colors duration-700"></div>
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-8 relative z-10">Send a Message</h2>
              <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input className="peer w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body pt-5 pb-2 px-0 focus:ring-0 focus:border-primary focus:border-b-2 transition-colors placeholder-transparent" id="name" name="name" onChange={handleChange} placeholder="Full Name" required type="text" value={formData.name}/>
                    <label className="absolute left-0 top-0 font-label text-on-surface-variant text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary tracking-wide" htmlFor="name">Full Name</label>
                  </div>
                  <div className="relative">
                    <input className="peer w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body pt-5 pb-2 px-0 focus:ring-0 focus:border-primary focus:border-b-2 transition-colors placeholder-transparent" id="email" name="email" onChange={handleChange} placeholder="Email Address" required type="email" value={formData.email}/>
                    <label className="absolute left-0 top-0 font-label text-on-surface-variant text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary tracking-wide" htmlFor="email">Email Address</label>
                  </div>
                </div>
                <div className="relative">
                  <input className="peer w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body pt-5 pb-2 px-0 focus:ring-0 focus:border-primary focus:border-b-2 transition-colors placeholder-transparent" id="subject" name="subject" onChange={handleChange} placeholder="Subject" type="text" value={formData.subject}/>
                  <label className="absolute left-0 top-0 font-label text-on-surface-variant text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary tracking-wide" htmlFor="subject">Subject</label>
                </div>
                <div className="relative">
                  <textarea className="peer w-full bg-transparent border-0 border-b border-outline-variant text-on-surface font-body pt-5 pb-2 px-0 focus:ring-0 focus:border-primary focus:border-b-2 transition-colors placeholder-transparent resize-none" id="message" name="message" onChange={handleChange} placeholder="Your Message" required rows={4} value={formData.message}></textarea>
                  <label className="absolute left-0 top-0 font-label text-on-surface-variant text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary tracking-wide" htmlFor="message">Your Message</label>
                </div>
                <button className="w-full md:w-auto bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold px-10 py-4 rounded-xl hover:shadow-[0px_8px_24px_rgba(202,151,45,0.25)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 group" type="submit">
                  Send Elegantly
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                {isSubmitted && (
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 flex flex-col gap-3">
                    <p className="font-body text-on-surface">
                      Your visitor request is ready. Continue the conversation on WhatsApp using the same support number shown on this page.
                    </p>
                    <a className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-headline font-semibold text-white" href={visitorWhatsAppMessage} rel="noreferrer" target="_blank">
                      Send via WhatsApp
                      <span className="material-symbols-outlined text-lg">open_in_new</span>
                    </a>
                  </div>
                )}
              </form>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-8 mt-12 lg:mt-0">
              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0px_12px_32px_rgba(27,28,26,0.06)] relative overflow-hidden">
                <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-secondary-container/30 rounded-full blur-2xl"></div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-6">Direct Connect</h3>
                <div className="space-y-6 relative z-10">
                  <a className="flex items-start gap-4 group" href={`tel:${supportPhoneHref}`}>
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-300 shrink-0">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="font-label text-sm text-on-surface-variant mb-1">Phone</p>
                      <p className="font-body text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">{supportPhoneDisplay}</p>
                    </div>
                  </a>
                  <a className="flex items-start gap-4 group" href={createWhatsAppUrl('Hello Honeyton, I would like to speak with support.')} rel="noreferrer" target="_blank">
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-300 shrink-0">
                      <span className="material-symbols-outlined">support_agent</span>
                    </div>
                    <div>
                      <p className="font-label text-sm text-on-surface-variant mb-1">WhatsApp</p>
                      <p className="font-body text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">{supportPhoneDisplay}</p>
                    </div>
                  </a>
                  <a className="flex items-start gap-4 group" href={`mailto:${supportEmail}`}>
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-300 shrink-0">
                      <span className="material-symbols-outlined">alternate_email</span>
                    </div>
                    <div>
                      <p className="font-label text-sm text-on-surface-variant mb-1">Email</p>
                      <p className="font-body text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">{supportEmail}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0px_12px_32px_rgba(27,28,26,0.06)]">
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-6">Regional Office</h3>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="font-body text-on-surface leading-relaxed">
                      The Honeyton Atelier<br/>
                      Level 42, Luxe Tower<br/>
                      Downtown Dubai<br/>
                      United Arab Emirates
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
