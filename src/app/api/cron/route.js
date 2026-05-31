import { NextResponse } from 'next/server';
import { runMonthlyBilling } from '../../../../scripts/charge-subscribers';

// This allows us to securely trigger the CRON job via Vercel
export async function GET(req) {
  // Security check: Vercel CRON sends a specific header
  const authHeader = req.headers.get('authorization');
  
  // You should set CRON_SECRET in your Vercel Environment Variables
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Execute the billing engine script
    await runMonthlyBilling();
    
    return NextResponse.json({ success: true, message: 'Billing cycle executed.' });
  } catch (error) {
    console.error('CRON Job Failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
