# AfriLink OSS — Unified African Payments SDK

[![npm version](https://img.shields.io/npm/v/afrilink-oss.svg)](https://www.npmjs.com/package/afrilink-oss)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/afrilink-oss/afrilink-oss/pulls)

**Unified open-source SDK for African mobile money payments — MTN MoMo, M-Pesa, Airtel Money, Orange Money, Vodacom, Wave.**

---

## Supported Providers

| Provider       | Countries                                     | Status     |
|----------------|-----------------------------------------------|------------|
| MTN MoMo       | UG, GH, RW, ZM, CM, CI, BJ, GN               | Live       |
| M-Pesa         | KE, TZ, MZ, CD, LS, GH, EG                   | Live       |
| Airtel Money   | UG, KE, TZ, RW, MW, ZM, MG, CD               | Live       |
| Orange Money   | CI, SN, ML, CM, GN, MG, MR                   | Partial    |
| Vodacom M-Pesa | TZ, ZA, MZ                                   | Skeleton   |
| Wave           | SN, CI, ML, BF, UG                           | Partial    |

---

## Installation

```bash
npm install afrilink-oss
```

---

## Quick Start (MTN Uganda)

```javascript
const afrilink = require('afrilink-oss');

const client = afrilink.init({
  provider: 'mtn',
  country: 'UG',
  apiKey: process.env.MTN_API_KEY,
  apiSecret: process.env.MTN_API_SECRET,
  subscriptionKey: process.env.MTN_SUBSCRIPTION_KEY,
  environment: 'sandbox'
});

// Collect a payment
const result = await client.collect({
  phone: '256700000000',
  amount: 5000,
  currency: 'UGX',
  reference: 'ORDER-001',
  callbackUrl: 'https://your-app.com/callback'
});

console.log(result.transactionId); // "uuid-v4-..."

// Verify status
const status = await client.verify({ transactionId: result.transactionId });
console.log(status.status); // "successful"
```

---

## API Reference

### `afrilink.init(config)`

| Parameter       | Type     | Required | Description                                          |
|-----------------|----------|----------|------------------------------------------------------|
| `provider`      | string   | Yes      | `mtn` \| `mpesa` \| `airtel` \| `orange` \| `vodacom` \| `wave` |
| `country`       | string   | Yes      | ISO 3166-1 alpha-2 country code                      |
| `apiKey`        | string   | Yes      | API key / client ID                                  |
| `apiSecret`     | string   | No       | API secret / client secret                           |
| `environment`   | string   | No       | `sandbox` (default) or `production`                  |

### `client.collect({ phone, amount, currency, reference, callbackUrl })`

Prompt a customer's mobile wallet to authorize a payment.

### `client.disburse({ phone, amount, currency, reference, note })`

Send funds from your account to a mobile wallet (B2C).

### `client.balance()`

Get the available balance on your merchant account.

### `client.verify({ transactionId })`

Poll the status of a previously initiated transaction.

### `afrilink.parseWebhook(provider, rawBody, headers)`

Normalize any provider webhook payload into one standard object:

```javascript
{
  transactionId, status, amount, currency, phone, provider, timestamp, raw
}
```

---

## Environment Variables

```bash
# MTN MoMo
MTN_API_KEY=
MTN_API_SECRET=
MTN_SUBSCRIPTION_KEY=
MTN_ENVIRONMENT=sandbox

# M-Pesa Safaricom
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_ENVIRONMENT=sandbox

# Airtel Money
AIRTEL_CLIENT_ID=
AIRTEL_CLIENT_SECRET=
AIRTEL_ENVIRONMENT=sandbox

# Orange Money
ORANGE_CLIENT_ID=
ORANGE_CLIENT_SECRET=

# Vodacom
VODACOM_CLIENT_ID=
VODACOM_CLIENT_SECRET=

# Wave
WAVE_API_KEY=
```

---

## Supported Countries

| Country Code | Country Name    | Provider(s)             |
|--------------|-----------------|-------------------------|
| UG           | Uganda          | MTN, Airtel, Wave       |
| KE           | Kenya           | M-Pesa, Airtel          |
| GH           | Ghana           | MTN, M-Pesa             |
| TZ           | Tanzania        | M-Pesa, Airtel, Vodacom |
| SN           | Senegal         | Orange, Wave            |
| RW           | Rwanda          | MTN, Airtel             |
| CI           | Côte d'Ivoire   | MTN, Orange, Wave       |

---

## Error Handling

```javascript
const { errors } = require('afrilink-oss');

try {
  await client.collect({ ... });
} catch (err) {
  if (err instanceof errors.AuthError) { /* Invalid credentials */ }
  if (err instanceof errors.NetworkError) { /* Connection issue */ }
  if (err instanceof errors.ValidationError) { /* Invalid config */ }
  if (err instanceof errors.ProviderError) { /* Provider rejected */ }
  // All errors have: message, code, provider, statusCode, raw
}
```

---

## Contributing

Contributions are welcome! Please open an issue or PR on [GitHub](https://github.com/afrilink-oss/afrilink-oss).

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Add tests for your changes
4. Run tests: `npm test`
5. Commit and push, then open a PR

---

## License

MIT © AfriLink OSS Contributors
