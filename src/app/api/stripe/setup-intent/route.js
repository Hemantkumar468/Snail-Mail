import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  apiVersion: '2023-10-16', // Always specify the API version
});

export async function POST(req) {
  try {
    const { email, name } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // 1. Check if we already have a customer with this email
    let customers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    let customerId;

    if (customers.data.length > 0) {
      // Use existing customer
      customerId = customers.data[0].id;
    } else {
      // 2. Create a new Customer
      const customer = await stripe.customers.create({
        email: email,
        name: name,
      });
      customerId = customer.id;
    }

    // 3. Create a SetupIntent for this customer
    // We use a SetupIntent to securely collect and save their card details
    // WITHOUT charging them. The card will be saved to this customer object.
    const setupIntent = await stripe.setupIntents.create({
      customer: customerId,
      payment_method_types: ['card'],
      usage: 'off_session', // We intend to charge this card later automatically
    });

    return NextResponse.json({
      clientSecret: setupIntent.client_secret,
      customerId: customerId,
    });
  } catch (error) {
    console.error('Error creating SetupIntent:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
