/**
 * AfriLink OSS — MTN Uganda Example
 * Full collect + verify flow using MTN MoMo sandbox
 */

require('dotenv').config();
const afrilink = require('../index');

async function main() {
  const client = afrilink.init({
    provider:        'mtn',
    country:         'UG',
    apiKey:          process.env.MTN_API_KEY,
    apiSecret:       process.env.MTN_API_SECRET,
    subscriptionKey: process.env.MTN_SUBSCRIPTION_KEY,
    environment:     process.env.MTN_ENVIRONMENT || 'sandbox',
  });

  console.log('AfriLink OSS — MTN Uganda Example\n');

  // 1. Collect payment
  console.log('Step 1: Initiating collection from +256700000000...');
  const collectResult = await client.collect({
    phone:       '256700000000',
    amount:      5000,
    currency:    'UGX',
    reference:   'ORDER-001',
    callbackUrl: 'https://your-app.com/callbacks/mtn',
  });
  console.log('Collection initiated:', collectResult);

  // 2. Verify status
  console.log('\nStep 2: Verifying transaction status...');
  const verifyResult = await client.verify({ transactionId: collectResult.transactionId });
  console.log('Transaction status:', verifyResult);

  // 3. Check balance
  console.log('\nStep 3: Checking account balance...');
  const balanceResult = await client.balance();
  console.log('Account balance:', balanceResult);
}

main().catch((err) => {
  console.error('Error:', err.message);
  if (err.raw) console.error('Raw response:', err.raw);
  process.exit(1);
});
