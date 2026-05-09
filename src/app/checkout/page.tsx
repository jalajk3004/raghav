"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-margin py-stack-xl flex flex-col items-center justify-center min-h-[70vh]">
        <span className="material-symbols-outlined text-8xl text-surface-variant mb-6">production_quantity_limits</span>
        <h1 className="font-h2 text-h2 text-primary mb-4">Your Cart is Empty</h1>
        <p className="font-body-lg text-on-surface-variant mb-8 text-center max-w-md">
          Looks like you haven't added any gear to your cart yet. Head back to the shop to find your elite equipment.
        </p>
        <Link 
          href="/shop"
          className="bg-primary-container text-[#0A0A0A] font-cta text-cta py-3 px-8 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <h1 className="font-h1 text-h2 text-primary mb-stack-md border-b border-white/10 pb-stack-sm">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-stack-md">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <div className="bg-[#121212]/50 rounded-xl border border-white/5 p-6 flex flex-col gap-6">
            <h2 className="font-h3 text-h3 text-primary border-b border-white/10 pb-4">Your Items</h2>
            
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 items-center sm:items-start pb-6 border-b border-white/5 last:border-0 last:pb-0">
                <div className="w-full sm:w-32 h-32 bg-[#0A0A0A] rounded-lg p-2 border border-white/5 flex-shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                </div>
                
                <div className="flex-grow flex flex-col gap-2 w-full">
                  <div className="flex justify-between items-start">
                    <Link href={`/product/${item.id}`} className="hover:text-primary-container transition-colors">
                      <h3 className="font-h4 text-xl text-primary">{item.name}</h3>
                    </Link>
                    <span className="font-cta text-primary-container text-lg">${item.price * item.quantity}</span>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4 sm:mt-auto">
                    <div className="flex items-center bg-[#0A0A0A] rounded border border-white/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:text-primary-container hover:bg-white/5 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="px-4 font-cta">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:text-primary-container hover:bg-white/5 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-error hover:text-error/80 text-sm font-cta uppercase tracking-wider flex items-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-[#121212]/80 backdrop-blur-md rounded-xl border border-white/10 p-6 sticky top-24">
            <h2 className="font-h3 text-h3 text-primary border-b border-white/10 pb-4 mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-4 font-body-lg text-on-surface-variant mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>Calculated at next step</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-white/10 pt-6 mb-8">
              <span className="font-h4 text-xl text-primary">Total</span>
              <span className="font-cta text-2xl text-primary-container">${cartTotal}</span>
            </div>
            
            <Link href="/checkout/secure" className="w-full bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">lock</span>
              Secure Checkout
            </Link>
            
            <div className="mt-6 flex justify-center items-center gap-4 text-surface-variant">
              <span className="material-symbols-outlined" title="Secure Payment">verified_user</span>
              <span className="material-symbols-outlined" title="Fast Shipping">local_shipping</span>
              <span className="material-symbols-outlined" title="Easy Returns">assignment_return</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
