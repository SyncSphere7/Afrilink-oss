import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const EXAMPLES = [
  {
    id: "mtn-collect",
    title: "MTN Uganda — Collect + Verify",
    provider: "mtn",
    country: "UG",
    description: "Full payment collection flow using MTN MoMo sandbox. Initiates payment, then polls for status.",
    code: `require('dotenv').config();
const afrilink = require('afrilink-oss');

async function main() {
  const client = afrilink.init({
    provider: 'mtn',
    country: 'UG',
    apiKey: process.env.MTN_API_KEY,
    apiSecret: process.env.MTN_API_SECRET,
    subscriptionKey: process.env.MTN_SUBSCRIPTION_KEY,
    environment: 'sandbox'
  });

  // Step 1: Initiate collection
  const result = await client.collect({
    phone: '256700000000',
    amount: 5000,
    currency: 'UGX',
    reference: 'ORDER-001',
    callbackUrl: 'https://your-app.com/webhooks/mtn'
  });

  console.log('Transaction ID:', result.transactionId);
  // → uuid-v4-...

  // Step 2: Verify status (after webhook or polling)
  const status = await client.verify({
    transactionId: result.transactionId
  });

  console.log('Status:', status.status);
  // → 'successful' | 'pending' | 'failed'
}

main().catch(console.error);`,
  },
  {
    id: "mtn-disburse",
    title: "MTN Ghana — Disburse Payout",
    provider: "mtn",
    country: "GH",
    description: "Send money to a customer's MTN wallet in Ghana using the Disbursement API.",
    code: `require('dotenv').config();
const afrilink = require('afrilink-oss');

async function payoutAgent() {
  const client = afrilink.init({
    provider: 'mtn',
    country: 'GH',
    apiKey: process.env.MTN_API_KEY,
    apiSecret: process.env.MTN_API_SECRET,
    subscriptionKey: process.env.MTN_SUBSCRIPTION_KEY,
    environment: 'sandbox'
  });

  const result = await client.disburse({
    phone: '233500000000',
    amount: 10,
    currency: 'GHS',
    reference: 'AGENT-COMMISSION-001',
    note: 'Commission payment'
  });

  console.log('Disbursement initiated:', result.transactionId);
}

payoutAgent().catch(console.error);`,
  },
  {
    id: "mpesa-stk",
    title: "M-Pesa Kenya — STK Push",
    provider: "mpesa",
    country: "KE",
    description: "Trigger an STK Push prompt on a Kenyan phone using Safaricom Daraja sandbox.",
    code: `require('dotenv').config();
const afrilink = require('afrilink-oss');

async function stkPush() {
  const client = afrilink.init({
    provider: 'mpesa',
    country: 'KE',
    apiKey: process.env.MPESA_CONSUMER_KEY,
    apiSecret: process.env.MPESA_CONSUMER_SECRET,
    shortcode: process.env.MPESA_SHORTCODE,
    passkey: process.env.MPESA_PASSKEY,
    environment: 'sandbox'
  });

  // Trigger STK push — customer sees a prompt on phone
  const result = await client.collect({
    phone: '254712345678',
    amount: 100,
    currency: 'KES',
    reference: 'ORDER-KE-001',
    callbackUrl: 'https://your-app.com/webhooks/mpesa'
  });

  console.log('CheckoutRequestID:', result.transactionId);
  // Customer approves on phone → webhook fires

  // Optionally poll for status:
  const status = await client.verify({
    transactionId: result.transactionId
  });
  console.log('Status:', status.status);
}

stkPush().catch(console.error);`,
  },
  {
    id: "airtel-collect",
    title: "Airtel Uganda — Collect + Balance",
    provider: "airtel",
    country: "UG",
    description: "Collect a payment via Airtel Money Uganda and check the merchant account balance.",
    code: `require('dotenv').config();
const afrilink = require('afrilink-oss');

async function airtelUganda() {
  const client = afrilink.init({
    provider: 'airtel',
    country: 'UG',
    apiKey: process.env.AIRTEL_CLIENT_ID,
    apiSecret: process.env.AIRTEL_CLIENT_SECRET,
    environment: 'sandbox'
  });

  // Collect payment
  const result = await client.collect({
    phone: '256751000000',
    amount: 2000,
    currency: 'UGX',
    reference: 'ORDER-AIRTEL-001'
  });
  console.log('Airtel txn ID:', result.transactionId);

  // Check balance
  const bal = await client.balance();
  console.log('Balance:', bal.balance, bal.currency);
}

airtelUganda().catch(console.error);`,
  },
  {
    id: "wave-checkout",
    title: "Wave Senegal — Checkout Session",
    provider: "wave",
    country: "SN",
    description: "Create a Wave checkout session and get the mobile redirect URL for the customer.",
    code: `require('dotenv').config();
const afrilink = require('afrilink-oss');

async function waveCheckout() {
  const client = afrilink.init({
    provider: 'wave',
    country: 'SN',
    apiKey: process.env.WAVE_API_KEY,
    environment: 'production'
  });

  const result = await client.collect({
    amount: 1000,
    currency: 'XOF',
    reference: 'ORDER-SN-001',
    callbackUrl: 'https://your-app.com/success'
  });

  // Redirect the customer to this URL to complete payment
  console.log('Wave checkout URL:', result.checkoutUrl);
  console.log('Session ID:', result.transactionId);
}

waveCheckout().catch(console.error);`,
  },
  {
    id: "error-handling",
    title: "Error Handling",
    provider: null,
    country: null,
    description: "Proper error handling with AfriLink error classes for robust production use.",
    code: `const afrilink = require('afrilink-oss');
const { errors } = afrilink;

async function robustCollect(client, params) {
  try {
    return await client.collect(params);
  } catch (err) {
    if (err instanceof errors.AuthError) {
      // Credentials are invalid or expired
      console.error('[AUTH] Check your API keys:', err.message);
      console.error('Provider:', err.provider);
      throw err; // Re-throw — cannot auto-recover
    }

    if (err instanceof errors.NetworkError) {
      // Transient network issue — safe to retry
      console.warn('[NETWORK] Retrying after 2s...', err.message);
      await new Promise(r => setTimeout(r, 2000));
      return client.collect(params);
    }

    if (err instanceof errors.ValidationError) {
      // Developer error — fix the code
      console.error('[VALIDATION]', err.message);
      console.error('Code:', err.code);
      throw err;
    }

    if (err instanceof errors.ProviderError) {
      // Provider rejected — check raw for details
      console.error('[PROVIDER]', err.message);
      console.error('Status:', err.statusCode);
      console.error('Raw:', JSON.stringify(err.raw, null, 2));
      throw err;
    }

    throw err; // Unknown error
  }
}`,
  },
  {
    id: "validation",
    title: "Provider-Country Validation",
    provider: null,
    country: null,
    description: "AfriLink throws descriptive errors for unsupported provider-country combinations.",
    code: `const afrilink = require('afrilink-oss');

// This throws ValidationError: Provider "mtn" does not support "ZA"
// (MTN doesn't operate in South Africa)
try {
  const client = afrilink.init({
    provider: 'mtn',
    country: 'ZA',
    apiKey: 'key',
    apiSecret: 'secret'
  });
} catch (err) {
  console.error(err.message);
  // "Provider mtn does not support country ZA.
  //  Supported countries: UG, GH, RW, ZM, CM, CI, BJ, GN"
}

// Check all valid combinations:
const { PROVIDER_COUNTRY_MAP } = afrilink;
console.log(PROVIDER_COUNTRY_MAP);
// {
//   mtn:     ['UG','GH','RW','ZM','CM','CI','BJ','GN'],
//   mpesa:   ['KE','TZ','MZ','CD','LS','GH','EG'],
//   airtel:  ['UG','KE','TZ','RW','MW','ZM','MG','CD'],
//   orange:  ['CI','SN','ML','CM','GN','MG','MR'],
//   vodacom: ['TZ','ZA','MZ'],
//   wave:    ['SN','CI','ML','BF','UG']
// }`,
  },
];

const PROVIDER_COLORS: Record<string, string> = {
  mtn:    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  mpesa:  "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  airtel: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  orange: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  wave:   "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
};

export default function Examples() {
  const [selected, setSelected] = useState("mtn-collect");
  const example = EXAMPLES.find((e) => e.id === selected)!;

  return (
    <div className="flex h-full">
      {/* Example list */}
      <aside className="hidden md:block w-64 flex-shrink-0 border-r border-border overflow-y-auto">
        <div className="p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Examples
          </p>
          <nav className="space-y-1">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                onClick={() => setSelected(ex.id)}
                data-testid={`example-tab-${ex.id}`}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-md transition-colors",
                  selected === ex.id
                    ? "bg-accent/10 text-accent font-medium"
                    : "text-muted-foreground hover-elevate"
                )}
              >
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  {ex.provider && (
                    <span className={cn("text-xs px-1.5 py-0.5 rounded font-mono font-medium", PROVIDER_COLORS[ex.provider] || "bg-muted text-muted-foreground")}>
                      {ex.provider}
                    </span>
                  )}
                  {ex.country && (
                    <span className="text-xs text-muted-foreground font-mono">{ex.country}</span>
                  )}
                </div>
                <span className="text-sm leading-snug">{ex.title}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Example content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile select */}
        <div className="md:hidden px-6 pt-6 pb-2">
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                onClick={() => setSelected(ex.id)}
                className={cn(
                  "px-2.5 py-1.5 rounded-md text-xs font-medium border",
                  selected === ex.id ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground"
                )}
              >
                {ex.title.split("—")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-6">
          {/* Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {example.provider && (
                <Badge className={cn("font-mono", PROVIDER_COLORS[example.provider])}>
                  {example.provider}
                </Badge>
              )}
              {example.country && (
                <Badge variant="outline" className="font-mono">{example.country}</Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold mb-2" data-testid="heading-example-title">{example.title}</h1>
            <p className="text-muted-foreground leading-relaxed">{example.description}</p>
          </div>

          <CodeBlock code={example.code} language="javascript" filename={`${example.id}.js`} />

          {example.provider && (
            <div className="rounded-md border border-border bg-muted/30 p-4">
              <p className="text-sm font-semibold mb-2">Prerequisites</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Install: <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">npm install afrilink-oss dotenv</code></li>
                <li>Register for sandbox credentials at the provider's developer portal</li>
                <li>Copy <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">.env.example</code> to <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">.env</code> and fill in your keys</li>
                <li>Run: <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">node {example.id}.js</code></li>
              </ul>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
