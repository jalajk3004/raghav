"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function SecureCheckoutPage() {
  const router = useRouter();
  const { cartTotal, cart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate network request
    setTimeout(() => {
      router.push("/checkout/success");
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-margin py-stack-xl text-center">
        <h1 className="text-h2 text-primary">Your cart is empty</h1>
        <Link href="/shop" className="text-primary-container mt-4 inline-block hover:underline">Return to shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <div className="mb-stack-md flex items-center justify-between border-b border-white/10 pb-stack-sm max-w-3xl mx-auto">
        <h1 className="font-h1 text-h2 text-primary flex items-center gap-3">
          <span className="material-symbols-outlined text-3xl">lock</span>
          Secure Checkout
        </h1>
        <div className="flex items-center gap-2 font-cta text-sm">
          <span className={step === 1 ? "text-primary-container" : "text-surface-variant"}>1. Shipping</span>
          <span className="text-surface-variant material-symbols-outlined text-sm">chevron_right</span>
          <span className={step === 2 ? "text-primary-container" : "text-surface-variant"}>2. Payment</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-stack-md">
        {/* Main Form Area */}
        <div className="flex-grow">
          {step === 1 && (
            <form onSubmit={handleNextStep} className="bg-[#121212]/50 border border-white/5 p-8 rounded-xl flex flex-col gap-6">
              <h2 className="font-h3 text-xl text-primary border-b border-white/10 pb-4">Shipping Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md" placeholder="john@example.com" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Address</label>
                <input required name="address" value={formData.address} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md" placeholder="123 Football St" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">City</label>
                  <input required name="city" value={formData.city} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md" placeholder="London" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Zip / Postal Code</label>
                  <input required name="zip" value={formData.zip} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md" placeholder="SW1A 1AA" />
                </div>
              </div>

              <button type="submit" className="mt-4 w-full bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2">
                Continue to Payment
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="bg-[#121212]/50 border border-white/5 p-8 rounded-xl flex flex-col gap-6">
              <div className="flex items-center gap-4 mb-2">
                <button type="button" onClick={() => setStep(1)} className="text-surface-variant hover:text-primary-container transition-colors">
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="font-h3 text-xl text-primary">Payment Information</h2>
              </div>
              
              <div className="bg-[#0A0A0A] border border-primary-container/30 rounded p-4 flex items-center gap-3 text-sm text-primary-container">
                <span className="material-symbols-outlined">info</span>
                This is a simulated checkout. Do not enter real card details.
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Card Number</label>
                <div className="relative">
                  <input required name="cardNumber" value={formData.cardNumber} onChange={handleChange} type="text" className="w-full bg-[#0A0A0A] border border-white/10 rounded pl-12 pr-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md font-mono" placeholder="0000 0000 0000 0000" maxLength={19} />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-surface-variant">credit_card</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">Expiry (MM/YY)</label>
                  <input required name="expiry" value={formData.expiry} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md font-mono" placeholder="12/26" maxLength={5} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider">CVV</label>
                  <input required name="cvv" value={formData.cvv} onChange={handleChange} type="text" className="bg-[#0A0A0A] border border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary-container transition-colors font-body-md font-mono" placeholder="123" maxLength={4} />
                </div>
              </div>

              <button disabled={isProcessing} type="submit" className="mt-4 w-full bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                {isProcessing ? (
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                ) : (
                  <>
                    <span className="material-symbols-outlined">paid</span>
                    Pay ${cartTotal}
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Small Summary Sidebar */}
        <div className="w-full md:w-1/3">
          <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-6 sticky top-24">
            <h3 className="font-h4 text-lg text-primary border-b border-white/10 pb-4 mb-4">Summary</h3>
            <div className="flex justify-between items-center text-on-surface-variant font-body-md mb-2">
              <span>Items ({cart.length})</span>
              <span>${cartTotal}</span>
            </div>
            <div className="flex justify-between items-center text-on-surface-variant font-body-md mb-4 pb-4 border-b border-white/10">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between items-center font-cta text-xl text-primary-container">
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
