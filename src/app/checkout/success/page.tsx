"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function SuccessPage() {
  const { clearCart } = useCart();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    // Generate a random order ID and clear the cart on component mount
    const randomId = "ORD-" + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    setOrderId(randomId);
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-xl flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(34,197,94,0.2)]">
        <span className="material-symbols-outlined text-5xl">check_circle</span>
      </div>
      
      <h1 className="font-h1 text-h2 text-primary mb-4">Payment Successful!</h1>
      <p className="font-body-lg text-on-surface-variant max-w-md mx-auto mb-2">
        Thank you for your purchase. Your premium gear is getting ready to be deployed.
      </p>
      
      {orderId && (
        <div className="bg-[#121212] border border-white/10 rounded-lg px-6 py-4 my-8 font-mono text-primary-container">
          Order ID: {orderId}
        </div>
      )}
      
      <p className="font-body-md text-surface-variant mb-8 max-w-sm mx-auto">
        A confirmation email has been sent to your address with the tracking details.
      </p>
      
      <Link 
        href="/shop"
        className="bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 px-10 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined">storefront</span>
        Continue Shopping
      </Link>
    </div>
  );
}
