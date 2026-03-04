/**
 * AfriLink OSS — Airtel Money Uganda Example
 * Collect + balance check skeleton
 */

require('dotenv').config();
const afrilink = require('../index');

async function main() {
  const client = afrilink.init({
    provider:    'airtel',
    country:     'UG',
    apiKey:      process.env.AIRTEL_CLIENT_ID,
    apiSecret:   process.env.AIRTEL_CLIENT_SECRET,
    environment: process.env.AIRTEL_ENVIRONMENT || 'sandbox',
  });

  console.log('AfriLink OSS — Airtel Uganda Example\n');

  // 1. Collect payment
  console.log('Step 1: Collecting from +256751000000...');
  const collectResult = await client.collect({
    phone:       '256751000000',
    amount:      2000,
    currency:    'UGX',
    reference:   'ORDER-AIRTEL-001',
    callbackUrl: 'https://your-app.com/callbacks/airtel',
  });
  console.log('Collection initiated:', collectResult);

  // 2. Balance check
  console.log('\nStep 2: Checking account balance...');
  const balanceResult = await client.balance();
  console.log('Balance:', balanceResult);
}

main().catch((err) => {
  console.error('Error:', err.message);
  if (err.raw) console.error('Raw response:', err.raw);
  process.exit(1);
});
