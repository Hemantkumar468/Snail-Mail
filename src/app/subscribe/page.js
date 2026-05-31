'use client';

import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../../components/CheckoutForm';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function SubscribePage() {
  const [step, setStep] = useState(1);
  const [clientSecret, setClientSecret] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    // In a real app, you would also save the customer details to your DB (Supabase) here
    // But first we create a SetupIntent to collect the card
    
    try {
      const res = await fetch('/api/stripe/setup-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, name: `${formData.firstName} ${formData.lastName}` }),
      });
      const data = await res.json();
      setClientSecret(data.clientSecret);
      setStep(2); // Move to payment step
    } catch (error) {
      console.error('Failed to initialize Stripe:', error);
    }
  };

  const handleSaveSuccess = (paymentMethodId) => {
    // Here we would call another API route to finalize the subscription in Supabase
    // passing the paymentMethodId, customer details, etc.
    setStep(3);
  };

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#e2858e', // var(--color-secondary)
      colorBackground: '#ffffff',
      colorText: '#4a3c31',
      fontFamily: '"DM Sans", sans-serif',
    },
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-6 py-16 flex-grow flex flex-col justify-center">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif mb-3 text-foreground">Join the Club</h1>
        <p className="text-foreground/70">Receive monthly letters of healing and planning.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-accent">
        
        {/* Step 1: Shipping Details */}
        {step === 1 && (
          <form onSubmit={handleDetailsSubmit} className="space-y-6">
            <h2 className="text-2xl font-serif mb-6 text-foreground border-b border-accent/50 pb-4">Shipping Details</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1">First Name</label>
                <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1">Last Name</label>
                <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-1">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-1">Address Line 1</label>
              <input required name="address1" value={formData.address1} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <label className="block text-sm font-medium text-foreground/80 mb-1">City</label>
                <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" placeholder="Capital City Only" />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-medium text-foreground/80 mb-1">State/Province</label>
                <input required name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-medium text-foreground/80 mb-1">Postal Code</label>
                <input required name="zip" value={formData.zip} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-accent/60 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-secondary text-white rounded-full font-medium shadow-md hover:bg-secondary/90 transition-colors mt-8">
              Continue to Payment
            </button>
          </form>
        )}

        {/* Step 2: Payment Details (SetupIntent) */}
        {step === 2 && clientSecret && (
          <div>
            <div className="flex items-center justify-between mb-6 border-b border-accent/50 pb-4">
              <h2 className="text-2xl font-serif text-foreground">Payment Details</h2>
              <button onClick={() => setStep(1)} className="text-sm text-secondary hover:underline">Back</button>
            </div>
            <Elements options={{ clientSecret, appearance }} stripe={stripePromise}>
              <CheckoutForm clientSecret={clientSecret} onSaveSuccess={handleSaveSuccess} />
            </Elements>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-primary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-3xl font-serif text-foreground mb-4">You're Subscribed!</h2>
            <p className="text-foreground/70 mb-8 max-w-md mx-auto">
              Your card has been securely saved. You will be charged at the end of the billing cycle, and your first beautiful letter will be on its way soon.
            </p>
            <a href="/" className="inline-block px-8 py-3 bg-secondary text-white rounded-full font-medium hover:bg-secondary/90 transition-colors">
              Return Home
            </a>
          </div>
        )}

      </div>
    </div>
  );
}
