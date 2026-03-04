import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  Zap,
  Globe2,
  Code2,
  Shield,
  Wrench,
  Users,
  Github,
  ExternalLink,
} from "lucide-react";

const GH_URL = "https://github.com/SyncSphere7/Afrilink-oss";

const PHASES = [
  {
    title: "Phase 1 -- Core SDK",
    status: "Shipped",
    statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    icon: Zap,
    items: [
      { done: true, text: "Unified 4-method API (collect, disburse, balance, verify)" },
      { done: true, text: "MTN MoMo provider (Uganda, Ghana, Rwanda + 12 countries)" },
      { done: true, text: "M-Pesa Safaricom provider (Kenya, Tanzania + 5 countries)" },
      { done: true, text: "Airtel Money provider (Uganda, Kenya, Tanzania + 5 countries)" },
      { done: true, text: "OAuth2 auto token refresh with in-memory caching" },
      { done: true, text: "Custom error classes (AuthError, NetworkError, ValidationError, ProviderError)" },
      { done: true, text: "Provider-country validation map" },
      { done: true, text: "Webhook normalization for MTN, M-Pesa, Airtel" },
      { done: true, text: "Jest test suite" },
    ],
  },
  {
    title: "Phase 2 -- Provider Expansion",
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    icon: Globe2,
    items: [
      { done: false, text: "Orange Money -- full Web Payment, B2C, balance (17 Francophone countries)" },
      { done: false, text: "Vodacom M-Pesa -- Tanzania, South Africa, Mozambique" },
      { done: false, text: "Wave -- complete payout + balance (Senegal, Ivory Coast, Mali, Burkina Faso, Uganda)" },
      { done: false, text: "PalmPay -- Nigeria (new provider)" },
      { done: false, text: "Moov Money -- Benin, Togo, Niger (new provider)" },
      { done: false, text: "Tigo Pesa -- Tanzania, Ghana (new provider)" },
    ],
  },
  {
    title: "Phase 3 -- Developer Experience",
    status: "Planned",
    statusColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    icon: Code2,
    items: [
      { done: false, text: "TypeScript type definitions (.d.ts) for the full SDK" },
      { done: false, text: "Python SDK port (afrilink-python)" },
      { done: false, text: "CLI tool for testing and debugging" },
      { done: false, text: "Interactive API explorer" },
      { done: false, text: "Postman collection for all providers" },
    ],
  },
  {
    title: "Phase 4 -- Production Hardening",
    status: "Planned",
    statusColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    icon: Shield,
    items: [
      { done: false, text: "Webhook signature verification for all providers" },
      { done: false, text: "Retry logic with exponential backoff" },
      { done: false, text: "Request/response logging with configurable levels" },
      { done: false, text: "Rate limiting awareness and backoff" },
      { done: false, text: "Idempotency key support" },
      { done: false, text: "Connection pooling for high-throughput scenarios" },
    ],
  },
  {
    title: "Phase 5 -- Ecosystem",
    status: "Future",
    statusColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    icon: Users,
    items: [
      { done: false, text: "React Native SDK wrapper" },
      { done: false, text: "Next.js / Express middleware package" },
      { done: false, text: "Dashboard / admin panel for transaction monitoring" },
      { done: false, text: "Stripe-like payment element for web" },
      { done: false, text: "Multi-provider routing (automatic failover)" },
      { done: false, text: "Sandbox simulator for offline testing" },
    ],
  },
];

const STATS = [
  { label: "Providers Shipped", value: "3", sub: "MTN, M-Pesa, Airtel" },
  { label: "Countries Covered", value: "30+", sub: "East, West, Central, Southern Africa" },
  { label: "API Methods", value: "4", sub: "collect, disburse, balance, verify" },
  { label: "Providers Planned", value: "6+", sub: "Orange, Vodacom, Wave, PalmPay, Moov, Tigo" },
];

export default function Roadmap() {
  const totalItems = PHASES.reduce((acc, p) => acc + p.items.length, 0);
  const doneItems = PHASES.reduce((acc, p) => acc + p.items.filter((i) => i.done).length, 0);
  const progress = Math.round((doneItems / totalItems) * 100);

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-12">
      {/* Header */}
      <div>
        <Badge variant="secondary" className="mb-3 font-mono">ROADMAP</Badge>
        <h1 className="text-3xl font-bold mb-3">Project Roadmap</h1>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          AfriLink OSS aims to become the standard open-source SDK for African mobile money payments.
          Here's what we've shipped and what's coming next.
        </p>
      </div>

      {/* Progress bar */}
      <div className="rounded-md border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold">Overall Progress</span>
          <span className="text-sm text-muted-foreground font-mono">{doneItems}/{totalItems} items ({progress}%)</span>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-md border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-accent">{s.value}</p>
            <p className="text-sm font-medium mt-1">{s.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <Separator />

      {/* Phases */}
      {PHASES.map((phase) => (
        <section key={phase.title}>
          <div className="flex items-center gap-3 mb-4">
            <phase.icon className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-bold">{phase.title}</h2>
            <Badge className={`${phase.statusColor} border-0 text-xs ml-auto`}>{phase.status}</Badge>
          </div>
          <div className="space-y-2">
            {phase.items.map((item, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-2.5 rounded-md border border-border bg-card">
                {item.done ? (
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 mt-0.5 text-muted-foreground/30 flex-shrink-0" />
                )}
                <span className={`text-sm leading-relaxed ${item.done ? "text-foreground" : "text-muted-foreground"}`}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
          <Separator className="mt-8" />
        </section>
      ))}

      {/* CTA */}
      <section className="rounded-md border border-border bg-card p-8 text-center">
        <Wrench className="w-8 h-8 text-accent mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Help us build the roadmap</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
          Pick an item from the roadmap and contribute. Or propose something new -- we're always open to ideas.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button asChild data-testid="button-contribute">
            <Link href="/contributing">
              Contributing Guide
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" data-testid="button-gh-issues">
            <a href={`${GH_URL}/issues`} target="_blank" rel="noreferrer">
              GitHub Issues
              <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
