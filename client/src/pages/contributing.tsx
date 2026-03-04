import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";
import {
  GitBranch,
  GitPullRequest,
  Code2,
  TestTube2,
  FileText,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Github,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const GH_URL = "https://github.com/SyncSphere7/Afrilink-oss";

const SETUP_CODE = `# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/Afrilink-oss.git
cd Afrilink-oss

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Fill in your sandbox API keys

# Run tests
npm test`;

const PROVIDER_CODE = `// src/providers/yourprovider.js
const BaseProvider = require('../core/base');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

class YourProvider extends BaseProvider {
  constructor(config) {
    super(config);
    this.baseUrl = config.environment === 'production'
      ? 'https://api.yourprovider.com'
      : 'https://sandbox.yourprovider.com';
  }

  async authenticate() {
    // Implement OAuth2 or API key authentication
    // Store token in this.token
    // Store expiry in this.tokenExpiry
  }

  async collect({ phone, amount, currency, reference, callbackUrl }) {
    await this.ensureAuth();
    // POST to provider's collection endpoint
    // Return: { transactionId, status: 'pending', provider: 'yourprovider' }
  }

  async disburse({ phone, amount, currency, reference, note }) {
    await this.ensureAuth();
    // POST to provider's disbursement endpoint
    // Return: { transactionId, status: 'pending', provider: 'yourprovider' }
  }

  async balance() {
    await this.ensureAuth();
    // GET provider's balance endpoint
    // Return: { balance, currency, provider: 'yourprovider' }
  }

  async verify({ transactionId }) {
    await this.ensureAuth();
    // GET transaction status
    // Return: { transactionId, status, amount, currency, phone, provider, raw }
  }
}

module.exports = YourProvider;`;

const REGISTER_CODE = `// src/core/client.js — Add your provider to the factory
const PROVIDERS = {
  mtn: require('../providers/mtn'),
  mpesa: require('../providers/mpesa'),
  airtel: require('../providers/airtel'),
  orange: require('../providers/orange'),
  vodacom: require('../providers/vodacom'),
  wave: require('../providers/wave'),
  yourprovider: require('../providers/yourprovider'),  // Add here
};

// src/core/client.js — Add country mapping
const PROVIDER_COUNTRY_MAP = {
  // ... existing mappings
  yourprovider: ['XX', 'YY', 'ZZ'],  // ISO country codes
};`;

const TEST_CODE = `// tests/yourprovider.test.js
const YourProvider = require('../src/providers/yourprovider');

describe('YourProvider', () => {
  let client;

  beforeEach(() => {
    client = new YourProvider({
      provider: 'yourprovider',
      country: 'XX',
      apiKey: 'test-key',
      apiSecret: 'test-secret',
      environment: 'sandbox'
    });
  });

  test('collect returns transactionId', async () => {
    const result = await client.collect({
      phone: '1234567890',
      amount: 1000,
      currency: 'XXX',
      reference: 'TEST-001'
    });
    expect(result.transactionId).toBeDefined();
    expect(result.status).toBe('pending');
    expect(result.provider).toBe('yourprovider');
  });

  test('throws AuthError on invalid credentials', async () => {
    // Test error handling...
  });
});`;

const COMMIT_PREFIXES = [
  { prefix: "feat:", desc: "New feature or provider", example: "feat: add PalmPay Nigeria provider" },
  { prefix: "fix:", desc: "Bug fix", example: "fix: handle M-Pesa timeout on STK push" },
  { prefix: "docs:", desc: "Documentation changes", example: "docs: add Wave checkout example" },
  { prefix: "test:", desc: "Test additions or fixes", example: "test: add Airtel balance mock test" },
  { prefix: "refactor:", desc: "Code restructuring", example: "refactor: extract common OAuth logic" },
];

const STEPS = [
  { icon: GitBranch, title: "1. Fork & Clone", desc: "Fork the repo on GitHub, then clone your fork locally" },
  { icon: Code2, title: "2. Create a Branch", desc: 'Create a feature branch: git checkout -b feat/your-feature' },
  { icon: TestTube2, title: "3. Write Code & Tests", desc: "Implement your changes and write tests. All tests must pass." },
  { icon: FileText, title: "4. Follow Conventions", desc: "Use async/await, throw AfriLinkError subclasses, add JSDoc comments" },
  { icon: GitPullRequest, title: "5. Submit PR", desc: "Push to your fork and open a Pull Request with a descriptive title" },
  { icon: CheckCircle2, title: "6. Review & Merge", desc: "Respond to review feedback. Once approved, it gets merged!" },
];

const PROVIDER_CHECKLIST = [
  "Create src/providers/yourprovider.js",
  "Implement all 4 methods: collect, disburse, balance, verify",
  "Add the provider to src/core/client.js factory",
  "Add country mapping to the validation map",
  "Add webhook parser in src/core/webhooks.js",
  "Add environment variables to .env.example",
  "Write tests in tests/yourprovider.test.js",
  "Add example in examples/",
  "Update the README provider table",
];

export default function Contributing() {
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-12">
      {/* Header */}
      <div>
        <Badge variant="secondary" className="mb-3 font-mono">CONTRIBUTING.md</Badge>
        <h1 className="text-3xl font-bold mb-3">Contributing to AfriLink OSS</h1>
        <p className="text-muted-foreground leading-relaxed max-w-2xl">
          AfriLink OSS is built for African developers, by African developers.
          Every contribution -- whether it's a new provider, a bug fix, better documentation,
          or test coverage -- helps build Africa's open-source payment infrastructure.
        </p>
      </div>

      <Separator />

      {/* Contribution Flow */}
      <section>
        <h2 className="text-xl font-bold mb-6">How to Contribute</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STEPS.map((step) => (
            <Card key={step.title} className="hover-elevate">
              <CardContent className="pt-6">
                <step.icon className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Development Setup */}
      <section>
        <h2 className="text-xl font-bold mb-3">Development Setup</h2>
        <p className="text-sm text-muted-foreground mb-4">Get the project running locally in under 2 minutes.</p>
        <CodeBlock code={SETUP_CODE} language="bash" filename="terminal" />
      </section>

      <Separator />

      {/* Adding a Provider */}
      <section>
        <h2 className="text-xl font-bold mb-3">Adding a New Provider</h2>
        <p className="text-sm text-muted-foreground mb-6">
          This is the most impactful contribution you can make. Here's the complete checklist:
        </p>

        <div className="mb-6 space-y-2">
          {PROVIDER_CHECKLIST.map((item, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-2.5 rounded-md border border-border bg-card">
              <span className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex-shrink-0 mt-0.5 flex items-center justify-center text-[10px] font-semibold text-muted-foreground">
                {i + 1}
              </span>
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>

        <h3 className="text-base font-semibold mb-3">Provider Template</h3>
        <CodeBlock code={PROVIDER_CODE} language="javascript" filename="src/providers/yourprovider.js" />

        <h3 className="text-base font-semibold mt-6 mb-3">Register in the Factory</h3>
        <CodeBlock code={REGISTER_CODE} language="javascript" filename="src/core/client.js" />

        <h3 className="text-base font-semibold mt-6 mb-3">Write Tests</h3>
        <CodeBlock code={TEST_CODE} language="javascript" filename="tests/yourprovider.test.js" />
      </section>

      <Separator />

      {/* Code Standards */}
      <section>
        <h2 className="text-xl font-bold mb-4">Code Standards</h2>
        <div className="space-y-3">
          {[
            { title: "async/await everywhere", desc: "Use async/await for all asynchronous code. No callbacks, no raw Promise chains." },
            { title: "AfriLinkError subclasses only", desc: "Always throw AuthError, NetworkError, ValidationError, or ProviderError. Never throw raw Error objects." },
            { title: "JSDoc comments", desc: "Add JSDoc comments to all public methods with @param and @returns annotations." },
            { title: "Tests must pass", desc: "All existing tests must continue to pass. Write new tests for your changes." },
            { title: "No hardcoded credentials", desc: "All API keys and secrets come from environment variables. Never commit credentials." },
          ].map((s) => (
            <div key={s.title} className="rounded-md border border-border bg-card p-4">
              <p className="font-medium text-sm mb-1">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Commit Messages */}
      <section>
        <h2 className="text-xl font-bold mb-4">Commit Message Format</h2>
        <div className="rounded-md border border-border overflow-x-auto">
          <table className="w-full text-sm min-w-[420px]">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Prefix</th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Description</th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground hidden sm:table-cell">Example</th>
              </tr>
            </thead>
            <tbody>
              {COMMIT_PREFIXES.map((c, i) => (
                <tr key={c.prefix} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                  <td className="px-4 py-3 font-mono text-xs text-accent font-medium">{c.prefix}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{c.desc}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-mono hidden sm:table-cell">{c.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Separator />

      {/* Wanted Contributions */}
      <section>
        <h2 className="text-xl font-bold mb-4">Most Wanted Contributions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Orange Money full implementation", desc: "Complete the Web Payment, B2C, and balance endpoints for Francophone Africa" },
            { title: "Vodacom M-Pesa integration", desc: "Implement with live Vodacom credentials for Tanzania, South Africa, Mozambique" },
            { title: "Wave checkout + payout", desc: "Complete Wave payout endpoint and balance check for West Africa" },
            { title: "PalmPay Nigeria", desc: "New provider for Nigeria's fast-growing mobile payments" },
            { title: "Moov Money", desc: "New provider for Benin, Togo, Niger, and Central Africa" },
            { title: "TypeScript type definitions", desc: "Full .d.ts type coverage for the entire SDK" },
            { title: "Webhook signature verification", desc: "Validate webhook authenticity for all providers" },
            { title: "Retry logic", desc: "Exponential backoff for transient network failures" },
          ].map((item) => (
            <div key={item.title} className="rounded-md border border-border bg-card p-4 hover-elevate">
              <p className="text-sm font-semibold mb-1">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-md border border-border bg-card p-8 text-center">
        <Users className="w-8 h-8 text-accent mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Ready to contribute?</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
          Fork the repo, pick an issue, and submit your first PR. Every contribution helps
          African developers build better financial products.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button asChild data-testid="button-fork-repo">
            <a href={GH_URL} target="_blank" rel="noreferrer">
              <Github className="mr-2 w-4 h-4" />
              Fork on GitHub
            </a>
          </Button>
          <Button asChild variant="outline" data-testid="button-issues">
            <a href={`${GH_URL}/issues`} target="_blank" rel="noreferrer">
              Browse Issues
              <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
