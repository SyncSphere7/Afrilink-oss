import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";

const PROVIDERS = [
  {
    id: "mtn",
    name: "MTN MoMo",
    fullName: "MTN Mobile Money",
    color: "#FFC700",
    countries: ["UG", "GH", "RW", "ZM", "CM", "CI", "BJ", "GN"],
    countryNames: ["Uganda", "Ghana", "Rwanda", "Zambia", "Cameroon", "Côte d'Ivoire", "Benin", "Guinea"],
    baseUrl: "https://sandbox.momodeveloper.mtn.com",
    auth: "OAuth2 Bearer Token",
    status: { collect: "live", disburse: "live", balance: "live", verify: "live" },
    envVars: ["MTN_API_KEY", "MTN_API_SECRET", "MTN_SUBSCRIPTION_KEY", "MTN_ENVIRONMENT"],
    docsUrl: "https://momodeveloper.mtn.com",
    notes: "Requires separate subscription keys for Collection and Disbursement products. UUID v4 is auto-generated per request.",
    initCode: `const client = afrilink.init({
  provider: 'mtn',
  country: 'UG',
  apiKey: process.env.MTN_API_KEY,
  apiSecret: process.env.MTN_API_SECRET,
  subscriptionKey: process.env.MTN_SUBSCRIPTION_KEY,
  environment: 'sandbox'
});`,
  },
  {
    id: "mpesa",
    name: "M-Pesa",
    fullName: "Safaricom M-Pesa (Daraja)",
    color: "#00a651",
    countries: ["KE", "TZ", "MZ", "CD", "LS", "GH", "EG"],
    countryNames: ["Kenya", "Tanzania", "Mozambique", "DR Congo", "Lesotho", "Ghana", "Egypt"],
    baseUrl: "https://sandbox.safaricom.co.ke",
    auth: "OAuth2 Bearer Token",
    status: { collect: "live", disburse: "live", balance: "live", verify: "live" },
    envVars: ["MPESA_CONSUMER_KEY", "MPESA_CONSUMER_SECRET", "MPESA_SHORTCODE", "MPESA_PASSKEY", "MPESA_ENVIRONMENT"],
    docsUrl: "https://developer.safaricom.co.ke",
    notes: "STK Push for collections. Password = Base64(shortcode + passkey + timestamp). Timestamps use YYYYMMDDHHmmss format.",
    initCode: `const client = afrilink.init({
  provider: 'mpesa',
  country: 'KE',
  apiKey: process.env.MPESA_CONSUMER_KEY,
  apiSecret: process.env.MPESA_CONSUMER_SECRET,
  shortcode: process.env.MPESA_SHORTCODE,
  passkey: process.env.MPESA_PASSKEY,
  environment: 'sandbox'
});`,
  },
  {
    id: "airtel",
    name: "Airtel Money",
    fullName: "Airtel Money Africa",
    color: "#e40000",
    countries: ["UG", "KE", "TZ", "RW", "MW", "ZM", "MG", "CD"],
    countryNames: ["Uganda", "Kenya", "Tanzania", "Rwanda", "Malawi", "Zambia", "Madagascar", "DR Congo"],
    baseUrl: "https://openapiuat.airtel.africa",
    auth: "OAuth2 Bearer Token",
    status: { collect: "live", disburse: "live", balance: "live", verify: "live" },
    envVars: ["AIRTEL_CLIENT_ID", "AIRTEL_CLIENT_SECRET", "AIRTEL_ENVIRONMENT"],
    docsUrl: "https://developers.airtel.africa",
    notes: "X-Country and X-Currency headers are required on every request. Currency is auto-derived from country if not specified.",
    initCode: `const client = afrilink.init({
  provider: 'airtel',
  country: 'UG',
  apiKey: process.env.AIRTEL_CLIENT_ID,
  apiSecret: process.env.AIRTEL_CLIENT_SECRET,
  environment: 'sandbox'
});`,
  },
  {
    id: "orange",
    name: "Orange Money",
    fullName: "Orange Money West Africa",
    color: "#f96b02",
    countries: ["CI", "SN", "ML", "CM", "GN", "MG", "MR"],
    countryNames: ["Côte d'Ivoire", "Senegal", "Mali", "Cameroon", "Guinea", "Madagascar", "Mauritania"],
    baseUrl: "https://api.orange.com",
    auth: "OAuth2 Bearer Token",
    status: { collect: "live", disburse: "pending", balance: "pending", verify: "live" },
    envVars: ["ORANGE_CLIENT_ID", "ORANGE_CLIENT_SECRET", "ORANGE_MERCHANT_KEY"],
    docsUrl: "https://developer.orange.com",
    notes: "Web Payment API is fully implemented. B2C disbursement and balance endpoints are pending credential approval from Orange partner team.",
    initCode: `const client = afrilink.init({
  provider: 'orange',
  country: 'CI',
  apiKey: process.env.ORANGE_CLIENT_ID,
  apiSecret: process.env.ORANGE_CLIENT_SECRET,
  merchantKey: process.env.ORANGE_MERCHANT_KEY,
  environment: 'sandbox'
});`,
  },
  {
    id: "vodacom",
    name: "Vodacom",
    fullName: "Vodacom M-Pesa",
    color: "#e60000",
    countries: ["TZ", "ZA", "MZ"],
    countryNames: ["Tanzania", "South Africa", "Mozambique"],
    baseUrl: "https://openapi.vodacom.com",
    auth: "OAuth2 Bearer Token",
    status: { collect: "skeleton", disburse: "skeleton", balance: "skeleton", verify: "skeleton" },
    envVars: ["VODACOM_CLIENT_ID", "VODACOM_CLIENT_SECRET"],
    docsUrl: "https://developer.vodacom.com",
    notes: "OAuth2 pattern mirrors Safaricom Daraja. Exact endpoint paths are pending live credential confirmation with Vodacom. Interface is complete.",
    initCode: `const client = afrilink.init({
  provider: 'vodacom',
  country: 'TZ',
  apiKey: process.env.VODACOM_CLIENT_ID,
  apiSecret: process.env.VODACOM_CLIENT_SECRET,
  environment: 'sandbox'
});`,
  },
  {
    id: "wave",
    name: "Wave",
    fullName: "Wave Mobile Money",
    color: "#1a56db",
    countries: ["SN", "CI", "ML", "BF", "UG"],
    countryNames: ["Senegal", "Côte d'Ivoire", "Mali", "Burkina Faso", "Uganda"],
    baseUrl: "https://api.wave.com",
    auth: "Bearer API Key (no OAuth)",
    status: { collect: "live", disburse: "skeleton", balance: "skeleton", verify: "live" },
    envVars: ["WAVE_API_KEY"],
    docsUrl: "https://docs.wave.com",
    notes: "Simpler auth — just a Bearer API key, no OAuth flow needed. Checkout sessions URL is returned in the response. Payout endpoint availability varies by market.",
    initCode: `const client = afrilink.init({
  provider: 'wave',
  country: 'SN',
  apiKey: process.env.WAVE_API_KEY,
  environment: 'sandbox'
});`,
  },
];

const STATUS_CONFIG = {
  live:    { label: "Live",    icon: CheckCircle2, className: "text-green-600 dark:text-green-400" },
  pending: { label: "Pending", icon: Clock,        className: "text-yellow-600 dark:text-yellow-400" },
  skeleton:{ label: "Skeleton",icon: AlertCircle,  className: "text-muted-foreground" },
};

export default function Providers() {
  const [selected, setSelected] = useState("mtn");
  const provider = PROVIDERS.find((p) => p.id === selected)!;

  return (
    <div className="flex h-full">
      {/* Sidebar list */}
      <aside className="hidden md:block w-52 flex-shrink-0 border-r border-border">
        <div className="sticky top-0 p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Providers
          </p>
          <nav className="space-y-0.5">
            {PROVIDERS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                data-testid={`provider-tab-${p.id}`}
                className={cn(
                  "w-full flex items-center gap-2.5 text-left text-sm px-3 py-2 rounded-md transition-colors",
                  selected === p.id
                    ? "bg-accent/10 text-accent font-medium"
                    : "text-muted-foreground hover-elevate"
                )}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: p.color }}
                />
                {p.name}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Provider Detail */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-8">
          {/* Mobile provider select */}
          <div className="md:hidden flex flex-wrap gap-2 mb-6">
            {PROVIDERS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium border transition-colors",
                  selected === p.id ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground"
                )}
              >
                {p.name}
              </button>
            ))}
          </div>

          {/* Header */}
          <div className="flex items-center gap-4">
            <div
              className="w-4 h-10 rounded-sm"
              style={{ backgroundColor: provider.color }}
            />
            <div>
              <h1 className="text-2xl font-bold" data-testid="heading-provider-name">{provider.name}</h1>
              <p className="text-muted-foreground text-sm">{provider.fullName}</p>
            </div>
          </div>

          {/* Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoCard label="Base URL" value={provider.baseUrl} mono />
            <InfoCard label="Auth Method" value={provider.auth} />
            <InfoCard label="Countries" value={`${provider.countries.length} supported`} />
          </div>

          {/* Countries */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Supported Countries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {provider.countries.map((code, i) => (
                  <div key={code} className="flex items-center gap-1.5" data-testid={`country-${code}`}>
                    <Badge variant="secondary" className="font-mono text-xs">{code}</Badge>
                    <span className="text-xs text-muted-foreground">{provider.countryNames[i]}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Method Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Method Support</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(["collect", "disburse", "balance", "verify"] as const).map((method) => {
                  const statusKey = provider.status[method] as keyof typeof STATUS_CONFIG;
                  const cfg = STATUS_CONFIG[statusKey] || STATUS_CONFIG.skeleton;
                  return (
                    <div
                      key={method}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-md bg-muted"
                      data-testid={`method-status-${method}`}
                    >
                      <cfg.icon className={cn("w-4 h-4", cfg.className)} />
                      <code className="text-xs font-mono font-medium">{method}()</code>
                      <span className={cn("text-xs", cfg.className)}>{cfg.label}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Init code */}
          <div>
            <h2 className="text-base font-semibold mb-3">Initialization</h2>
            <CodeBlock code={provider.initCode} language="javascript" filename="init.js" />
          </div>

          {/* Env vars */}
          <div>
            <h2 className="text-base font-semibold mb-3">Environment Variables</h2>
            <div className="rounded-md border border-border overflow-hidden">
              {provider.envVars.map((v, i) => (
                <div
                  key={v}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 font-mono text-sm",
                    i % 2 === 0 ? "bg-card" : "bg-muted/30",
                    i < provider.envVars.length - 1 && "border-b border-border"
                  )}
                >
                  <span className="text-accent font-medium">{v}</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-muted-foreground italic">your_value</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          {provider.notes && (
            <div className="rounded-md border border-border bg-accent/5 p-4">
              <p className="text-sm font-semibold mb-1 text-accent">Implementation Notes</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{provider.notes}</p>
            </div>
          )}

          {/* External link */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={provider.docsUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="link-provider-docs"
              className="text-sm text-accent underline underline-offset-2"
            >
              Official {provider.name} Developer Docs →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoCard({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
      <p className={cn("text-sm font-medium leading-snug", mono && "font-mono text-xs break-all")}>{value}</p>
    </div>
  );
}
