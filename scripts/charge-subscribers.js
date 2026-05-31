/**
 * Billing Webhook / CRON Job Script
 * 
 * In production, this script would be hosted as a Serverless Function 
 * (e.g., an API route like /api/cron/charge-subscriptions) and triggered 
 * on the 1st of every month using Vercel Cron or a similar scheduler.
 * 
 * Flow:
 * 1. Query Supabase for all active subscribers whose term has ended.
 * 2. Retrieve their saved Stripe Customer ID.
 * 3. Fetch their saved PaymentMethod from Stripe.
 * 4. Create a PaymentIntent to charge them (off_session).
 */

const Stripe = require('stripe');
const { createClient } = require('@supabase/supabase-js');

// These would normally be loaded via process.env
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_...';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xyz.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'ey...';

const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SUBSCRIPTION_PRICE_CENTS = 1500; // $15.00 a month

async function runMonthlyBilling() {
  console.log('--- Starting Monthly Billing Cycle ---');

  try {
    // 1. Get all active subscribers from Supabase
    // In a real app, you'd filter by `current_period_end`
    const { data: subscribers, error } = await supabase
      .from('subscribers')
      .select('*')
      .eq('status', 'active');

    if (error) throw error;

    if (!subscribers || subscribers.length === 0) {
      console.log('No active subscribers found.');
      return;
    }

    console.log(`Found ${subscribers.length} active subscribers. Processing charges...`);

    for (const sub of subscribers) {
      try {
        console.log(`\nProcessing subscriber: ${sub.email}`);

        // 2. Fetch the Customer's saved payment methods from Stripe
        const paymentMethods = await stripe.paymentMethods.list({
          customer: sub.stripe_customer_id,
          type: 'card',
        });

        if (paymentMethods.data.length === 0) {
          console.error(`❌ No saved card found for ${sub.email}. Setting status to past_due.`);
          // Update DB to mark as past_due
          await supabase.from('subscribers').update({ status: 'past_due' }).eq('id', sub.id);
          continue;
        }

        const defaultPaymentMethod = paymentMethods.data[0].id;

        // 3. Create an off-session PaymentIntent
        const paymentIntent = await stripe.paymentIntents.create({
          amount: SUBSCRIPTION_PRICE_CENTS,
          currency: 'usd',
          customer: sub.stripe_customer_id,
          payment_method: defaultPaymentMethod,
          off_session: true,
          confirm: true, // Automatically confirm the payment right now
          description: `Snail-Mail Monthly Subscription for ${sub.email}`,
        });

        if (paymentIntent.status === 'succeeded') {
          console.log(`✅ Successfully charged $15.00 to ${sub.email}`);
          // Update their next billing date in Supabase
          const nextMonth = new Date();
          nextMonth.setMonth(nextMonth.getMonth() + 1);
          
          await supabase
            .from('subscribers')
            .update({ current_period_end: nextMonth.toISOString() })
            .eq('id', sub.id);
            
        } else {
          console.log(`⚠️ Payment status for ${sub.email}: ${paymentIntent.status}`);
        }

      } catch (err) {
        // Handle specific Stripe card errors (e.g. insufficient funds, expired)
        if (err.type === 'StripeCardError') {
          console.error(`💳 Card declined for ${sub.email}: ${err.message}`);
          await supabase.from('subscribers').update({ status: 'past_due' }).eq('id', sub.id);
        } else {
          console.error(`🚨 Error processing ${sub.email}:`, err);
        }
      }
    }

    console.log('\n--- Monthly Billing Cycle Complete ---');

  } catch (globalError) {
    console.error('CRITICAL: Billing Cycle Failed to start.', globalError);
  }
}

// In a real environment, this file wouldn't just run itself on import,
// but for demonstration purposes, we invoke it if run via `node`.
if (require.main === module) {
  // runMonthlyBilling();
  console.log("CRON job script loaded. Execute runMonthlyBilling() to process payments.");
}

module.exports = { runMonthlyBilling };
