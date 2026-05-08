export default function ContactPage() {
  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <div className="mb-stack-md flex items-center justify-between border-b border-white/10 pb-stack-sm">
        <h1 className="font-h1 text-h2 text-primary">Contact Us</h1>
      </div>
      <div className="max-w-2xl">
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-md">
          Have a question about our gear? Need support with an order? Drop us a message and our elite support team will get back to you.
        </p>
        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-label-bold text-label-bold text-primary uppercase">Name</label>
            <input 
              type="text" 
              id="name" 
              className="bg-[#121212] border border-white/10 rounded p-4 text-primary focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all font-body-md"
              placeholder="Your name"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-label-bold text-label-bold text-primary uppercase">Email</label>
            <input 
              type="email" 
              id="email" 
              className="bg-[#121212] border border-white/10 rounded p-4 text-primary focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all font-body-md"
              placeholder="Your email address"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-label-bold text-label-bold text-primary uppercase">Message</label>
            <textarea 
              id="message" 
              rows={5}
              className="bg-[#121212] border border-white/10 rounded p-4 text-primary focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all font-body-md resize-none"
              placeholder="How can we help you?"
            ></textarea>
          </div>
          <button 
            type="button"
            className="mt-4 bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
