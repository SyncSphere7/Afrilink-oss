import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";
import { cn } from "@/lib/utils";

const INIT_CODE = `const afrilink = require('afrilink-oss');

const client = afrilink.init({
  provider: 'mtn',         // 'mtn' | 'mpesa' | 'airtel' | 'orange' | 'vodacom' | 'wave'
  country: 'UG',           // ISO country code
  apiKey: process.env.MTN_API_KEY,
  apiSecret: process.env.MTN_API_SECRET,
  environment: 'sandbox'   // 'sandbox' | 'production'
});`;

const COLLECT_CODE = `const result = await client.collect({
  phone: '256700000000',        // E.164 or local format
  amount: 5000,                 // Amount in smallest unit (UGX, KES, etc.)
  currency: 'UGX',              // ISO currency code
  reference: 'ORDER-001',       // Your order/reference ID
  callbackUrl: 'https://your-app.com/webhook'  // Optional
});

// Returns:
// {
//   transactionId: 'uuid-v4-...',  // Use this to verify later
//   status: 'pending',
//   provider: 'mtn'
// }`;

const DISBURSE_CODE = `const result = await client.disburse({
  phone: '256700000000',
  amount: 2000,
  currency: 'UGX',
  reference: 'PAYOUT-001',
  note: 'Salary payment'       // Optional description
});

// Returns:
// {
//   transactionId: 'uuid-v4-...',
//   status: 'pending',
//   provider: 'mtn'
// }`;

const BALANCE_CODE = `const result = await client.balance();

// Returns:
// {
//   balance: 1250000,
//   currency: 'UGX',
//   provider: 'mtn'
// }`;

const VERIFY_CODE = `const result = await client.verify({
  transactionId: 'uuid-v4-from-collect'
});

// Returns:
// {
//   transactionId: 'uuid-v4-...',
//   status: 'successful',   // 'successful' | 'pending' | 'failed' | 'rejected'
//   amount: 5000,
//   currency: 'UGX',
//   phone: '256700000000',
//   provider: 'mtn',
//   raw: { ... }            // Raw provider response
// }`;

const ERROR_CODE = `const { errors } = require('afrilink-oss');

try {
  const result = await client.collect({ ... });
} catch (err) {
  if (err instanceof errors.AuthError) {
    console.error('Authentication failed:', err.message);
    console.error('Status code:', err.statusCode);
  } else if (err instanceof errors.NetworkError) {
    console.error('Network problem:', err.message);
  } else if (err instanceof errors.ValidationError) {
    console.error('Invalid input:', err.message);
  } else if (err instanceof errors.ProviderError) {
    console.error('Provider rejected:', err.message);
    console.error('Raw response:', err.raw);
  }
  // All errors have: message, code, provider, statusCode, raw
}`;

const WEBHOOK_CODE = `const afrilink = require('afrilink-oss');
const express = require('express');
const app = express();

app.post('/webhook/mtn', express.raw({ type: 'application/json' }), (req, res) => {
  const event = afrilink.parseWebhook('mtn', req.body, req.headers);
  // event = {
  //   transactionId: 'ref-001',
  //   status: 'success',    // Normalized: 'success' | 'failed' | 'pending'
  //   amount: 5000,
  //   currency: 'UGX',
  //   phone: '256700000000',
  //   provider: 'mtn',
  //   timestamp: '2024-01-01T12:00:00Z',
  //   raw: { ... }
  // }
  if (event.status === 'success') {
    // Fulfill the order
  }
  res.sendStatus(200);
});`;

const ENV_CODE = `# MTN MoMo
MTN_API_KEY=your_api_user_id
MTN_API_SECRET=your_api_key
MTN_SUBSCRIPTION_KEY=your_subscription_key
MTN_ENVIRONMENT=sandbox

# M-Pesa (Safaricom Daraja)
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=your_lipa_na_mpesa_passkey
MPESA_ENVIRONMENT=sandbox

# Airtel Money
AIRTEL_CLIENT_ID=your_client_id
AIRTEL_CLIENT_SECRET=your_client_secret
AIRTEL_ENVIRONMENT=sandbox

# Orange Money
ORANGE_CLIENT_ID=your_client_id
ORANGE_CLIENT_SECRET=your_client_secret
ORANGE_MERCHANT_KEY=your_merchant_key

# Vodacom M-Pesa
VODACOM_CLIENT_ID=your_client_id
VODACOM_CLIENT_SECRET=your_client_secret

# Wave
WAVE_API_KEY=your_wave_api_key`;

const sections = [
  { id: "init", label: "Initialization" },
  { id: "collect", label: "collect()" },
  { id: "disburse", label: "disburse()" },
  { id: "balance", label: "balance()" },
  { id: "verify", label: "verify()" },
  { id: "errors", label: "Error Handling" },
  { id: "webhooks", label: "Webhooks" },
  { id: "env", label: "Environment Variables" },
];

export default function Docs() {
  const [activeSection, setActiveSection] = useState("init");

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex h-full">
      {/* In-page TOC */}
      <aside className="hidden lg:block w-52 flex-shrink-0 border-r border-border">
        <div className="sticky top-0 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            On this page
          </p>
          <nav className="space-y-0.5">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                data-testid={`toc-${s.id}`}
                className={cn(
                  "w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors",
                  activeSection === s.id
                    ? "bg-accent/10 text-accent font-medium"
                    : "text-muted-foreground hover-elevate"
                )}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-16">
          {/* Header */}
          <div>
            <Badge variant="secondary" className="mb-3 font-mono">API Reference</Badge>
            <h1 className="text-3xl font-bold mb-3">Documentation</h1>
            <p className="text-muted-foreground leading-relaxed">
              AfriLink OSS exposes a consistent 4-method API across all providers.
              Install via npm, configure your credentials, and start accepting payments.
            </p>
          </div>

          <Separator />

          {/* Initialization */}
          <section id="init">
            <SectionHeader
              title="Initialization"
              badge="afrilink.init(config)"
              desc="Create a provider client with your credentials. The factory validates your configuration and throws a descriptive error for any invalid combination."
            />
            <CodeBlock code={INIT_CODE} language="javascript" filename="index.js" />
            <ParamTable params={[
              { name: "provider", type: "string", req: true, desc: "One of: mtn | mpesa | airtel | orange | vodacom | wave" },
              { name: "country", type: "string", req: true, desc: "ISO 3166-1 alpha-2 country code (e.g. UG, KE, GH)" },
              { name: "apiKey", type: "string", req: true, desc: "Provider API key or client ID" },
              { name: "apiSecret", type: "string", req: false, desc: "Provider secret (not needed for Wave)" },
              { name: "environment", type: "string", req: false, desc: '"sandbox" (default) or "production"' },
            ]} />
          </section>

          <Separator />

          {/* collect */}
          <section id="collect">
            <SectionHeader
              title="client.collect()"
              badge="POST payment request"
              desc="Prompt a customer's mobile money wallet to authorize a payment. Returns a transactionId which you should store to verify later."
              badgeColor="green"
            />
            <CodeBlock code={COLLECT_CODE} language="javascript" filename="collect.js" />
            <ParamTable params={[
              { name: "phone", type: "string", req: true, desc: "Customer phone number (E.164 recommended)" },
              { name: "amount", type: "number", req: true, desc: "Amount in local currency units (integer)" },
              { name: "currency", type: "string", req: true, desc: "ISO 4217 currency code (UGX, KES, GHS, etc.)" },
              { name: "reference", type: "string", req: false, desc: "Your order/reference ID for reconciliation" },
              { name: "callbackUrl", type: "string", req: false, desc: "Webhook URL to receive payment status notifications" },
            ]} />
          </section>

          <Separator />

          {/* disburse */}
          <section id="disburse">
            <SectionHeader
              title="client.disburse()"
              badge="B2C transfer"
              desc="Send funds from your business account to a customer's mobile wallet. Useful for payouts, refunds, and commissions."
              badgeColor="blue"
            />
            <CodeBlock code={DISBURSE_CODE} language="javascript" filename="disburse.js" />
            <ParamTable params={[
              { name: "phone", type: "string", req: true, desc: "Recipient phone number" },
              { name: "amount", type: "number", req: true, desc: "Amount to send" },
              { name: "currency", type: "string", req: true, desc: "ISO 4217 currency code" },
              { name: "reference", type: "string", req: false, desc: "Internal reference for reconciliation" },
              { name: "note", type: "string", req: false, desc: "Description shown to recipient" },
            ]} />
          </section>

          <Separator />

          {/* balance */}
          <section id="balance">
            <SectionHeader
              title="client.balance()"
              badge="Account balance"
              desc="Retrieve the available balance in your merchant/business account. No parameters required."
              badgeColor="purple"
            />
            <CodeBlock code={BALANCE_CODE} language="javascript" filename="balance.js" />
          </section>

          <Separator />

          {/* verify */}
          <section id="verify">
            <SectionHeader
              title="client.verify()"
              badge="Transaction status"
              desc="Poll the status of a previously initiated collect or disburse. Use this after a callback or as a fallback if the webhook was not received."
              badgeColor="orange"
            />
            <CodeBlock code={VERIFY_CODE} language="javascript" filename="verify.js" />
            <ParamTable params={[
              { name: "transactionId", type: "string", req: true, desc: "The transactionId returned from collect() or disburse()" },
            ]} />
          </section>

          <Separator />

          {/* errors */}
          <section id="errors">
            <SectionHeader
              title="Error Handling"
              badge="afrilink.errors"
              desc="All errors extend AfriLinkError and include provider, statusCode, and raw for full debugging context."
            />
            <CodeBlock code={ERROR_CODE} language="javascript" filename="error-handling.js" />
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: "AuthError", desc: "Invalid credentials or expired tokens", code: "AUTH_ERROR" },
                { name: "NetworkError", desc: "Connection timeouts or DNS failures", code: "NETWORK_ERROR" },
                { name: "ValidationError", desc: "Invalid config or missing params", code: "VALIDATION_ERROR" },
                { name: "ProviderError", desc: "Provider-side rejection or error", code: "PROVIDER_ERROR" },
              ].map((e) => (
                <div key={e.name} className="rounded-md border border-border p-4 bg-card">
                  <code className="text-sm font-mono font-semibold text-accent">{e.name}</code>
                  <p className="text-xs text-muted-foreground mt-1">{e.desc}</p>
                  <Badge variant="outline" className="mt-2 text-xs font-mono">{e.code}</Badge>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* webhooks */}
          <section id="webhooks">
            <SectionHeader
              title="Webhook Parsing"
              badge="afrilink.parseWebhook()"
              desc="Normalize provider webhook payloads into a single standard format. Works with raw or parsed JSON bodies."
            />
            <CodeBlock code={WEBHOOK_CODE} language="javascript" filename="webhook-handler.js" />
          </section>

          <Separator />

          {/* env vars */}
          <section id="env">
            <SectionHeader
              title="Environment Variables"
              badge=".env"
              desc="All provider credentials are passed via environment variables. Never commit them to source control."
            />
            <CodeBlock code={ENV_CODE} language="bash" filename=".env" />
            <p className="mt-3 text-sm text-muted-foreground">
              Copy <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">.env.example</code> to{" "}
              <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">.env</code> and fill in your credentials.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

function SectionHeader({
  title,
  badge,
  desc,
  badgeColor = "secondary",
}: {
  title: string;
  badge: string;
  desc: string;
  badgeColor?: string;
}) {
  const colorMap: Record<string, string> = {
    green:  "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    blue:   "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    secondary: "",
  };
  const cls = colorMap[badgeColor] || "";
  return (
    <div className="mb-5">
      <span className={cn("inline-block text-xs font-mono px-2 py-1 rounded-md mb-3 border", cls || "bg-secondary text-secondary-foreground border-border")}>
        {badge}
      </span>
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function ParamTable({ params }: { params: Array<{ name: string; type: string; req: boolean; desc: string }> }) {
  return (
    <div className="mt-5 rounded-md border border-border overflow-x-auto">
      <table className="w-full text-sm min-w-[480px]">
        <thead>
          <tr className="bg-muted border-b border-border">
            <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Param</th>
            <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Type</th>
            <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Required</th>
            <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Description</th>
          </tr>
        </thead>
        <tbody>
          {params.map((p, i) => (
            <tr key={p.name} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
              <td className="px-4 py-2.5 font-mono text-xs text-accent font-medium whitespace-nowrap">{p.name}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{p.type}</td>
              <td className="px-4 py-2.5">
                {p.req ? (
                  <Badge variant="default" className="text-xs">required</Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs">optional</Badge>
                )}
              </td>
              <td className="px-4 py-2.5 text-xs text-muted-foreground">{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
