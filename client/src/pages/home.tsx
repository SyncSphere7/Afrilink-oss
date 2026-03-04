import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/code-block";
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
} from "lucide-react";
import logoPath from "@assets/IMG_0673_1772581369830.png";

const QUICK_START = `const afrilink = require('afrilink-oss');

const client = afrilink.init({
  provider: 'mtn',
  country: 'UG',
  apiKey: process.env.MTN_API_KEY,
  apiSecret: process.env.MTN_API_SECRET,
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

// Verify the transaction
const status = await client.verify({
  transactionId: result.transactionId
});

console.log(status.status); // "successful"`;

const INSTALL_CODE = `npm install afrilink-oss`;

const PROVIDERS = [
  {
    id: "mtn",
    name: "MTN MoMo",
    color: "bg-yellow-400",
    textColor: "text-yellow-900",
    countries: ["UG", "GH", "RW", "ZM", "CM", "CI"],
    description: "Mobile Money for 17+ African countries",
  },
  {
    id: "mpesa",
    name: "M-Pesa",
    color: "bg-green-500",
    textColor: "text-white",
    countries: ["KE", "TZ", "MZ", "CD", "GH"],
    description: "Safaricom Daraja API for Kenya & beyond",
  },
  {
    id: "airtel",
    name: "Airtel Money",
    color: "bg-red-500",
    textColor: "text-white",
    countries: ["UG", "KE", "TZ", "RW", "MW"],
    description: "Airtel Money across East & Central Africa",
  },
  {
    id: "orange",
    name: "Orange Money",
    color: "bg-orange-500",
    textColor: "text-white",
    countries: ["CI", "SN", "ML", "CM", "GN"],
    description: "Orange Money in West & Central Africa",
  },
  {
    id: "vodacom",
    name: "Vodacom",
    color: "bg-red-600",
    textColor: "text-white",
    countries: ["TZ", "ZA", "MZ"],
    description: "Vodacom M-Pesa for Southern Africa",
  },
  {
    id: "wave",
    name: "Wave",
    color: "bg-blue-500",
    textColor: "text-white",
    countries: ["SN", "CI", "ML", "BF", "UG"],
    description: "Wave mobile money across West Africa",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "One Unified API",
    desc: "The same 4 methods — collect, disburse, balance, verify — across all 6 providers.",
  },
  {
    icon: Shield,
    title: "Auto Token Refresh",
    desc: "OAuth2 tokens are cached in memory and automatically refreshed before expiry.",
  },
  {
    icon: Globe2,
    title: "20+ Countries",
    desc: "Built-in provider-country validation with clear errors for unsupported combinations.",
  },
  {
    icon: RefreshCw,
    title: "Webhook Parsing",
    desc: "Normalize MTN, M-Pesa, and Airtel webhook formats into one standard object.",
  },
];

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
            <Badge
              data-testid="badge-version"
              className="bg-white/15 text-white border-white/20 font-mono"
            >
              v0.1.0
            </Badge>
            <Badge className="bg-white/15 text-white border-white/20">
              MIT License
            </Badge>
            <Badge className="bg-accent text-accent-foreground">
              Open Source
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" data-testid="heading-hero">
            Unified African Mobile<br />
            <span className="text-accent">Money Payments SDK</span>
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
            Connect MTN MoMo, M-Pesa, Airtel Money, Orange Money, Vodacom, and Wave
            into one consistent developer interface. One API. Six networks. Twenty+ countries.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground font-semibold"
              data-testid="button-get-started"
            >
              <Link href="/docs">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-white/10"
              data-testid="button-github"
            >
              <a href="https://github.com/afrilink-oss/afrilink-oss" target="_blank" rel="noreferrer">
                <Github className="mr-2 w-4 h-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 md:px-12 py-12 space-y-16">
        {/* Install */}
        <section>
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">
            Installation
          </h2>
          <CodeBlock
            code={INSTALL_CODE}
            language="bash"
            filename="terminal"
            data-testid="code-install"
          />
        </section>

        {/* Features */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Why AfriLink OSS?</h2>
          <p className="text-muted-foreground mb-6">
            Stop writing separate integrations for each provider. One SDK handles them all.
          </p>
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

        {/* Supported Providers */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Supported Providers</h2>
          <p className="text-muted-foreground mb-6">
            Six major African mobile money networks, fully integrated.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROVIDERS.map((p) => (
              <Card
                key={p.id}
                className="hover-elevate cursor-pointer"
                data-testid={`card-provider-${p.id}`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`w-3 h-3 rounded-full ${p.color}`} />
                    <span className="font-semibold">{p.name}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {p.countries.map((c) => (
                      <Badge key={c} variant="secondary" className="text-xs font-mono">
                        {c}
                      </Badge>
                    ))}
                    {p.countries.length >= 5 && (
                      <Badge variant="outline" className="text-xs">+more</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Start */}
        <section>
          <h2 className="text-2xl font-bold mb-2">Quick Start</h2>
          <p className="text-muted-foreground mb-6">
            Get up and running with MTN Uganda in under 2 minutes.
          </p>
          <CodeBlock
            code={QUICK_START}
            language="javascript"
            filename="collect-and-verify.js"
          />
          <div className="mt-4 flex gap-3">
            <Button asChild variant="default" data-testid="button-full-docs">
              <Link href="/docs">
                Full API Reference
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-see-examples">
              <Link href="/examples">See All Examples</Link>
            </Button>
          </div>
        </section>

        {/* The 4 Methods */}
        <section>
          <h2 className="text-2xl font-bold mb-2">The Unified Interface</h2>
          <p className="text-muted-foreground mb-6">
            Every provider exposes exactly these 4 methods.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                method: "collect()",
                desc: "Request a payment from a customer's mobile wallet.",
                params: "phone, amount, currency, reference, callbackUrl",
                color: "text-green-600 dark:text-green-400",
              },
              {
                method: "disburse()",
                desc: "Send funds to a mobile money account (B2C).",
                params: "phone, amount, currency, reference, note",
                color: "text-blue-600 dark:text-blue-400",
              },
              {
                method: "balance()",
                desc: "Retrieve the account balance for the configured shortcode/wallet.",
                params: "none",
                color: "text-purple-600 dark:text-purple-400",
              },
              {
                method: "verify()",
                desc: "Check the status of a transaction by its ID.",
                params: "transactionId",
                color: "text-orange-500 dark:text-orange-400",
              },
            ].map((m) => (
              <Card key={m.method} data-testid={`card-method-${m.method}`}>
                <CardContent className="pt-6">
                  <code className={`text-base font-mono font-bold ${m.color}`}>{m.method}</code>
                  <p className="text-sm text-muted-foreground mt-2 mb-3">{m.desc}</p>
                  <div className="text-xs font-mono bg-muted rounded-md px-3 py-2 text-muted-foreground">
                    {`{ ${m.params} }`}
                  </div>
                </CardContent>
              </Card>
            ))}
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
              <a href="https://github.com/afrilink-oss/afrilink-oss" target="_blank" rel="noreferrer">
                <Github className="mr-2 w-4 h-4" />
                Star on GitHub
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
