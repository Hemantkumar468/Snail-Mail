'use client';

import { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';

export default function CheckoutForm({ clientSecret, onSaveSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    // We don't want to let default form submission happen here,
    // which would refresh the page.
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setIsLoading(true);

    const { error, setupIntent } = await stripe.confirmSetup({
      elements,
      redirect: 'if_required', // We handle redirect manually or just show success
      confirmParams: {
        return_url: `${window.location.origin}/subscribe/success`,
      },
    });

    if (error) {
      setErrorMessage(error.message);
    } else if (setupIntent && setupIntent.status === 'succeeded') {
      onSaveSuccess(setupIntent.payment_method);
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <PaymentElement className="mb-6" />
      <button 
        disabled={!stripe || isLoading} 
        className="w-full py-4 bg-secondary text-white rounded-full font-medium shadow-md hover:bg-secondary/90 transition-colors disabled:opacity-50"
      >
        {isLoading ? "Securely Saving..." : "Save Card & Subscribe"}
      </button>
      {/* Show error message to your customers */}
      {errorMessage && (
        <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
          {errorMessage}
        </div>
      )}
      <p className="text-xs text-foreground/50 mt-4 text-center">
        Your card will not be charged today. You will be billed at the end of the subscription term.
      </p>
    </form>
  );
}
