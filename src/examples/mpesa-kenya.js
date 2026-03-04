/**
 * AfriLink OSS — M-Pesa Kenya Example
 * STK Push + status check using Daraja sandbox
 */

require('dotenv').config();
const afrilink = require('../index');

async function main() {
  const client = afrilink.init({
    provider:     'mpesa',
    country:      'KE',
    apiKey:       process.env.MPESA_CONSUMER_KEY,
    apiSecret:    process.env.MPESA_CONSUMER_SECRET,
    shortcode:    process.env.MPESA_SHORTCODE,
    passkey:      process.env.MPESA_PASSKEY,
    environment:  process.env.MPESA_ENVIRONMENT || 'sandbox',
  });

  console.log('AfriLink OSS — M-Pesa Kenya Example\n');

  // 1. STK Push (collect)
  console.log('Step 1: Sending STK Push to +254712345678...');
  const collectResult = await client.collect({
    phone:       '254712345678',
    amount:      100,
    currency:    'KES',
    reference:   'ORDER-KE-001',
    callbackUrl: 'https://your-app.com/callbacks/mpesa',
  });
  console.log('STK Push sent:', collectResult);

  // 2. Check transaction status
  console.log('\nStep 2: Checking transaction status...');
  const verifyResult = await client.verify({ transactionId: collectResult.transactionId });
  console.log('Transaction status:', verifyResult);
}

main().catch((err) => {
  console.error('Error:', err.message);
  if (err.raw) console.error('Raw response:', err.raw);
  process.exit(1);
});
