import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";
import { ProviderLogo } from "@/components/provider-logo";
import { Link } from "wouter";
import {
  Zap,
  Shield,
  Globe2,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Package,
  Github,
  ExternalLink,
  Users,
  Bug,
  Lightbulb,
  Star,
  Clock,
  MapPin,
} from "lucide-react";
import logoPath from "@assets/IMG_0673_1772581369830.png";

const BEFORE_AFTER = `// Before AfriLink OSS — maintaining 6 different integrations
// After AfriLink OSS — one interface for all of them
const client = afrilink.init({ provider: 'mtn', country: 'UG', ... });
const client = afrilink.init({ provider: 'mpesa', country: 'KE', ... });
const client = afrilink.init({ provider: 'airtel', country: 'TZ', ... });
// Same 4 methods work on all three`;

const QUICK_START = `const afrilink = require('afrilink-oss');

const client = afrilink.init({
  provider: 'mtn',
  country: 'UG',
  apiKey: process.env.MTN_API_KEY,
  apiSecret: process.env.MTN_API_SECRET,
  environment: 'sandbox'
});

// Collect a payment from a customer
const payment = await client.collect({
  phone: '256771234567',
  amount: 5000,
  currency: 'UGX',
  reference: 'ORDER-001',
  callbackUrl: 'https://yourapp.com/webhook'
});

// Send money to a customer
const payout = await client.disburse({
  phone: '256771234567',
  amount: 5000,
  currency: 'UGX',
  reference: 'PAYOUT-001',
  note: 'Salary payment'
});

// Check wallet balance
const balance = await client.balance();

// Verify a transaction
const status = await client.verify({
  transactionId: payment.transactionId
});`;

const INSTALL_CODE = `npm install afrilink-oss`;
const INSTALL_YARN = `yarn add afrilink-oss`;

const PROVIDERS = [
  {
    id: "mtn",
    name: "MTN MoMo",
    color: "bg-yellow-400",
    countries: "UG, GH, RW, ZM, CM, CI, BJ, GN + 12 more",
    methods: "collect, disburse, balance, verify",
    status: "Live",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description: "Mobile Money for 17+ African countries",
  },
  {
    id: "mpesa",
    name: "M-Pesa (Safaricom)",
    color: "bg-green-500",
    countries: "KE, TZ, MZ, CD, LS, GH, EG",
    methods: "collect, disburse, balance, verify",
    status: "Live",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description: "Safaricom Daraja API for Kenya & beyond",
  },
  {
    id: "airtel",
    name: "Airtel Money",
    color: "bg-red-500",
    countries: "UG, KE, TZ, RW, MW, ZM, MG, CD",
    methods: "collect, disburse, balance, verify",
    status: "Live",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    description: "Airtel Money across East & Central Africa",
  },
  {
    id: "orange",
    name: "Orange Money",
    color: "bg-orange-500",
    countries: "CI, SN, ML, CM, GN, MG, MR + 10 more",
    methods: "collect, disburse",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    description: "Orange Money in West & Central Africa",
  },
  {
    id: "vodacom",
    name: "Vodacom M-Pesa",
    color: "bg-red-600",
    countries: "TZ, ZA, MZ",
    methods: "collect, disburse, balance, verify",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    description: "Vodacom M-Pesa for Southern Africa",
  },
  {
    id: "wave",
    name: "Wave",
    color: "bg-blue-500",
    countries: "SN, CI, ML, BF, UG",
    methods: "collect, verify",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    description: "Wave mobile money across West Africa",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "One Unified API",
    desc: "The same 4 methods -- collect, disburse, balance, verify -- across all 6 providers. Swap providers by changing a single config value.",
  },
  {
    icon: Shield,
    title: "Auto Token Refresh",
    desc: "OAuth2 tokens are cached in memory and automatically refreshed before expiry. No manual token management needed.",
  },
  {
    icon: Globe2,
    title: "30+ Countries",
    desc: "Built-in provider-country validation with clear errors for unsupported combinations. Coverage across East, West, Central, and Southern Africa.",
  },
  {
    icon: RefreshCw,
    title: "Webhook Normalization",
    desc: "Normalize MTN, M-Pesa, and Airtel webhook formats into one standard object. One handler for all providers.",
  },
];

const SANDBOX_KEYS = [
  { provider: "MTN MoMo", url: "https://momodeveloper.mtn.com", time: "Instant" },
  { provider: "M-Pesa", url: "https://developer.safaricom.co.ke", time: "Instant" },
  { provider: "Airtel Money", url: "https://developer.airtel.africa", time: "24-48 hours" },
  { provider: "Orange Money", url: "https://developer.orange.com", time: "24-72 hours" },
  { provider: "Vodacom", url: "https://openapi.vodacom.com", time: "48-72 hours" },
  { provider: "Wave", url: "https://wave.com/en/developers", time: "Varies" },
];

const COUNTRIES_TABLE = [
  { code: "UG", name: "Uganda", providers: "MTN, Airtel, Wave" },
  { code: "KE", name: "Kenya", providers: "M-Pesa, Airtel" },
  { code: "GH", name: "Ghana", providers: "MTN, M-Pesa" },
  { code: "TZ", name: "Tanzania", providers: "M-Pesa, Airtel, Vodacom" },
  { code: "SN", name: "Senegal", providers: "Orange, Wave" },
  { code: "RW", name: "Rwanda", providers: "MTN, Airtel" },
  { code: "CI", name: "Cote d'Ivoire", providers: "MTN, Orange, Wave" },
  { code: "ZM", name: "Zambia", providers: "MTN, Airtel" },
  { code: "CM", name: "Cameroon", providers: "MTN, Orange" },
  { code: "ML", name: "Mali", providers: "Orange, Wave" },
  { code: "ZA", name: "South Africa", providers: "Vodacom" },
  { code: "MZ", name: "Mozambique", providers: "M-Pesa, Vodacom" },
  { code: "CD", name: "DR Congo", providers: "M-Pesa, Airtel" },
  { code: "MW", name: "Malawi", providers: "Airtel" },
  { code: "BF", name: "Burkina Faso", providers: "Wave" },
  { code: "MG", name: "Madagascar", providers: "Airtel, Orange" },
  { code: "GN", name: "Guinea", providers: "MTN, Orange" },
  { code: "BJ", name: "Benin", providers: "MTN" },
];

const ROADMAP = [
  { done: true, text: "MTN MoMo (Uganda, Ghana, Rwanda + 12 countries)" },
  { done: true, text: "M-Pesa Safaricom (Kenya, Tanzania + 5 countries)" },
  { done: true, text: "Airtel Money (Uganda, Kenya, Tanzania + 5 countries)" },
  { done: false, text: "Orange Money (17 Francophone African countries)" },
  { done: false, text: "Vodacom M-Pesa (Tanzania, South Africa, Mozambique)" },
  { done: false, text: "Wave (Senegal, Ivory Coast, Mali, Burkina Faso, Uganda)" },
  { done: false, text: "PalmPay (Nigeria)" },
  { done: false, text: "Moov Money (Benin, Togo, Niger)" },
  { done: false, text: "TypeScript types" },
  { done: false, text: "Python SDK" },
  { done: false, text: "Webhook signature verification" },
  { done: false, text: "Retry logic with exponential backoff" },
];

const ERROR_CODE = `const { errors } = require('afrilink-oss');

try {
  await client.collect({ phone, amount, currency, reference });
} catch (err) {
  if (err instanceof errors.AuthError) {
    console.log('Invalid API credentials');
  } else if (err instanceof errors.ValidationError) {
    console.log('Invalid parameters:', err.message);
  } else if (err instanceof errors.NetworkError) {
    console.log('Network/provider error:', err.statusCode);
  }
  // All errors include: message, code, provider, statusCode, raw
}`;

const WEBHOOK_SNIPPET = `app.post('/webhook', (req, res) => {
  const event = afrilink.parseWebhook('mtn', req.body, req.headers);
  // Returns: { transactionId, status, amount, currency, phone, provider, timestamp, raw }
  res.sendStatus(200);
});`;

const GH_URL = "https://github.com/SyncSphere7/Afrilink-oss";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-primary to-primary/80 text-white py-20 px-6 md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(22_80%_58%_/_0.15),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(22_80%_58%_/_0.10),_transparent_50%)]" />
        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <img src={logoPath} alt="AfriLink OSS" className="h-16 w-auto drop-shadow-lg" />
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge data-testid="badge-version" className="bg-white/15 text-white border-white/20 font-mono">v0.1.0</Badge>
            <Badge className="bg-white/15 text-white border-white/20">MIT License</Badge>
            <Badge className="bg-accent text-accent-foreground">Open Source</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" data-testid="heading-hero">
            Unified African Mobile<br />
            <span className="text-accent">Money Payments SDK</span>
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
            One interface. Six networks. 30+ African countries. Stop writing separate integrations
            for every mobile money provider. AfriLink OSS gives every African developer a single,
            consistent API to collect payments, send disbursements, check balances, and verify transactions.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground font-semibold" data-testid="button-get-started">
              <Link href="/docs">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-white bg-white/10" data-testid="button-github">
              <a href={GH_URL} target="_blank" rel="noreferrer">
                <Github className="mr-2 w-4 h-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 md:px-12 py-12 space-y-16">

        {/* Why AfriLink */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Why AfriLink OSS?</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl leading-relaxed">
            African developers building fintech products face a painful reality: every mobile money provider
            has a different API, different auth flow, different webhook format, and different error codes.
            You end up writing and maintaining six different integrations for one product.
            <strong className="text-foreground"> AfriLink OSS solves this.</strong> One unified SDK. One consistent interface.
            Swap providers by changing a single config value.
          </p>
          <CodeBlock code={BEFORE_AFTER} language="javascript" filename="the-difference.js" />
        </section>

        {/* Features */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <Card key={f.title} className="hover-elevate" data-testid={`card-feature-${f.title.toLowerCase().replace(/\s/g, "-")}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{f.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Supported Providers Table */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Supported Providers</h2>
          <p className="text-muted-foreground mb-6">Coverage: 30+ African countries across 6 networks.</p>
          <div className="rounded-md border border-border overflow-x-auto">
            <table className="w-full text-sm min-w-[500px]">
              <thead>
                <tr className="bg-muted border-b border-border">
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Provider</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Countries</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground hidden md:table-cell">Methods</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {PROVIDERS.map((p, i) => (
                  <tr key={p.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <ProviderLogo provider={p.id} size="sm" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{p.countries}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground hidden md:table-cell">{p.methods}</td>
                    <td className="px-4 py-3">
                      <Badge className={`${p.statusColor} border-0 text-xs`}>{p.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Separator />

        {/* Installation */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Installation</h2>
          <div className="space-y-3">
            <CodeBlock code={INSTALL_CODE} language="bash" filename="npm" />
            <CodeBlock code={INSTALL_YARN} language="bash" filename="yarn" />
          </div>
        </section>

        {/* Quick Start */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Quick Start</h2>
          <p className="text-muted-foreground mb-4">
            Set up environment variables, initialize, and start accepting payments in minutes.
          </p>
          <CodeBlock code={QUICK_START} language="javascript" filename="index.js" />
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild variant="default" data-testid="button-full-docs">
              <Link href="/docs">Full API Reference <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-see-examples">
              <Link href="/examples">See All Examples</Link>
            </Button>
          </div>
        </section>

        <Separator />

        {/* The 4 Methods */}
        <section>
          <h2 className="text-2xl font-bold mb-2">The Unified Interface</h2>
          <p className="text-muted-foreground mb-6">Every provider exposes exactly these 4 methods.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { method: "collect()", desc: "Initiate a payment request from a customer's mobile money wallet.", params: "phone, amount, currency, reference, callbackUrl", color: "text-green-600 dark:text-green-400" },
              { method: "disburse()", desc: "Send money from your wallet to a customer (B2C).", params: "phone, amount, currency, reference, note", color: "text-blue-600 dark:text-blue-400" },
              { method: "balance()", desc: "Returns current wallet balance. No parameters required.", params: "none", color: "text-purple-600 dark:text-purple-400" },
              { method: "verify()", desc: "Check the status of any transaction by its ID.", params: "transactionId", color: "text-orange-500 dark:text-orange-400" },
            ].map((m) => (
              <Card key={m.method} data-testid={`card-method-${m.method}`}>
                <CardContent className="pt-6">
                  <code className={`text-base font-mono font-bold ${m.color}`}>{m.method}</code>
                  <p className="text-sm text-muted-foreground mt-2 mb-3">{m.desc}</p>
                  <div className="text-xs font-mono bg-muted rounded-md px-3 py-2 text-muted-foreground">{`{ ${m.params} }`}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Webhook snippet */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Webhook Normalization</h2>
          <p className="text-muted-foreground mb-4">Normalize webhook payloads from any provider into one standard format.</p>
          <CodeBlock code={WEBHOOK_SNIPPET} language="javascript" filename="webhook.js" />
          <Button asChild variant="outline" className="mt-3" data-testid="button-webhook-docs">
            <Link href="/webhooks">Full Webhook Guide <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </section>

        {/* Error Handling */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Error Handling</h2>
          <p className="text-muted-foreground mb-4">All errors include: message, code, provider, statusCode, raw.</p>
          <CodeBlock code={ERROR_CODE} language="javascript" filename="error-handling.js" />
        </section>

        <Separator />

        {/* Sandbox API Keys */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Get Your Sandbox API Keys</h2>
          <p className="text-muted-foreground mb-6">Register at each provider's developer portal to get sandbox credentials.</p>
          <div className="rounded-md border border-border overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="bg-muted border-b border-border">
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Provider</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Developer Portal</th>
                  <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Approval Time</th>
                </tr>
              </thead>
              <tbody>
                {SANDBOX_KEYS.map((s, i) => (
                  <tr key={s.provider} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">{s.provider}</td>
                    <td className="px-4 py-3">
                      <a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2 text-xs font-mono flex items-center gap-1">
                        {s.url.replace("https://", "")} <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {s.time === "Instant" ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-yellow-500" />
                        )}
                        <span className="text-sm text-muted-foreground">{s.time}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Separator />

        {/* Supported Countries */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Supported Countries</h2>
          <p className="text-muted-foreground mb-6">Full country-to-provider mapping.</p>
          <div className="rounded-md border border-border overflow-x-auto">
            <table className="w-full text-sm min-w-[360px]">
              <thead>
                <tr className="bg-muted border-b border-border">
                  <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Code</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Country</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Provider(s)</th>
                </tr>
              </thead>
              <tbody>
                {COUNTRIES_TABLE.map((c, i) => (
                  <tr key={c.code} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="px-4 py-2 font-mono text-xs text-accent font-medium">{c.code}</td>
                    <td className="px-4 py-2 text-sm">{c.name}</td>
                    <td className="px-4 py-2 text-xs text-muted-foreground">{c.providers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Separator />

        {/* Roadmap */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Roadmap</h2>
          <p className="text-muted-foreground mb-6">What's shipped and what's coming next.</p>
          <div className="space-y-2">
            {ROADMAP.map((item, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-2.5 rounded-md border border-border bg-card">
                <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.done ? "text-green-500" : "text-muted-foreground/30"}`} />
                <span className={`text-sm leading-relaxed ${item.done ? "text-foreground" : "text-muted-foreground"}`}>{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Contributing */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Contributing</h2>
          <p className="text-muted-foreground mb-6">
            AfriLink OSS is built for African developers, by African developers.
            Contributions are what make this project grow -- every PR matters.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: "Add a new provider", desc: "Orange Money, Wave, PalmPay, Moov Money" },
              { title: "Add TypeScript type definitions", desc: "Full type coverage for the SDK" },
              { title: "Improve test coverage", desc: "Mock tests for all providers and edge cases" },
              { title: "Add a new country", desc: "Extend existing providers to new markets" },
              { title: "Improve documentation", desc: "Better examples, guides, and tutorials" },
              { title: "Webhook signature verification", desc: "Validate webhook authenticity" },
            ].map((item) => (
              <div key={item.title} className="rounded-md border border-border bg-card p-4 hover-elevate">
                <p className="text-sm font-semibold mb-1">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="outline" data-testid="button-contributing">
            <Link href="/contributing">Contributing Guide <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </section>

        <Separator />

        {/* Community */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Community</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href={`${GH_URL}/issues`} target="_blank" rel="noreferrer" className="rounded-md border border-border bg-card p-5 hover-elevate flex flex-col items-center text-center gap-2" data-testid="link-issues">
              <Bug className="w-6 h-6 text-accent" />
              <span className="font-semibold text-sm">Found a bug?</span>
              <span className="text-xs text-muted-foreground">Open an issue</span>
            </a>
            <a href={`${GH_URL}/discussions`} target="_blank" rel="noreferrer" className="rounded-md border border-border bg-card p-5 hover-elevate flex flex-col items-center text-center gap-2" data-testid="link-discussions">
              <Lightbulb className="w-6 h-6 text-accent" />
              <span className="font-semibold text-sm">Have an idea?</span>
              <span className="text-xs text-muted-foreground">Start a discussion</span>
            </a>
            <a href={GH_URL} target="_blank" rel="noreferrer" className="rounded-md border border-border bg-card p-5 hover-elevate flex flex-col items-center text-center gap-2" data-testid="link-star">
              <Star className="w-6 h-6 text-accent" />
              <span className="font-semibold text-sm">Find this useful?</span>
              <span className="text-xs text-muted-foreground">Star on GitHub</span>
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-md border border-border bg-card p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Package className="w-6 h-6 text-accent" />
            <span className="font-mono font-semibold">afrilink-oss</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Ready to build for Africa?</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Join African developers building the next generation of financial applications.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button size="lg" asChild data-testid="button-npm-cta">
              <a href="https://www.npmjs.com/package/afrilink-oss" target="_blank" rel="noreferrer">
                <Package className="mr-2 w-4 h-4" />
                npm install afrilink-oss
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-github-cta">
              <a href={GH_URL} target="_blank" rel="noreferrer">
                <Github className="mr-2 w-4 h-4" />
                Star on GitHub
              </a>
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            MIT (c) 2026 AfriLink OSS Contributors -- Built with love for Africa's developer community
          </p>
        </section>
      </div>
    </div>
  );
}
