import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";
import { ProviderLogo } from "@/components/provider-logo";

const PARSE_CODE = `const afrilink = require('afrilink-oss');

// Normalized webhook event shape (all providers):
// {
//   transactionId: string,  // Provider-specific transaction ID
//   status: string,         // Normalized: 'success' | 'failed' | 'pending' | 'rejected'
//   amount: number | null,  // Payment amount
//   currency: string | null,
//   phone: string | null,   // Customer phone number
//   provider: string,       // 'mtn' | 'mpesa' | 'airtel' etc.
//   timestamp: string,      // ISO 8601
//   raw: object             // Original webhook payload
// }

const event = afrilink.parseWebhook('mtn', req.body, req.headers);
console.log(event.status); // 'success' | 'failed' | 'pending'`;

const EXPRESS_CODE = `const express = require('express');
const afrilink = require('afrilink-oss');

const app = express();

// MTN MoMo webhook
app.post('/webhooks/mtn', express.json(), (req, res) => {
  const event = afrilink.parseWebhook('mtn', req.body, req.headers);
  handlePaymentEvent(event);
  res.sendStatus(200);
});

// M-Pesa STK Callback
app.post('/webhooks/mpesa', express.json(), (req, res) => {
  const event = afrilink.parseWebhook('mpesa', req.body, req.headers);
  handlePaymentEvent(event);
  res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

// Airtel Money webhook
app.post('/webhooks/airtel', express.json(), (req, res) => {
  const event = afrilink.parseWebhook('airtel', req.body, req.headers);
  handlePaymentEvent(event);
  res.sendStatus(200);
});

function handlePaymentEvent(event) {
  console.log(\`[\${event.provider.toUpperCase()}] \${event.transactionId} -> \${event.status}\`);
  if (event.status === 'success') {
    // Fulfill order, send receipt, update database...
  } else if (event.status === 'failed') {
    // Notify customer, reverse reservation...
  }
}`;

const MTN_PAYLOAD = `// MTN sends this to your callbackUrl:
{
  "referenceId": "uuid-v4",
  "status": "SUCCESSFUL",    // SUCCESSFUL | FAILED | PENDING | REJECTED
  "amount": "5000",
  "currency": "UGX",
  "payer": { "partyIdType": "MSISDN", "partyId": "256700000000" },
  "requestTime": "2024-01-01T12:00:00Z",
  "externalId": "ORDER-001"
}`;

const MPESA_PAYLOAD = `// M-Pesa sends this to your CallBackURL:
{
  "Body": {
    "stkCallback": {
      "ResultCode": 0,
      "ResultDesc": "The service request is processed successfully.",
      "CheckoutRequestID": "ws_CO_123",
      "CallbackMetadata": {
        "Item": [
          { "Name": "Amount", "Value": 100 },
          { "Name": "MpesaReceiptNumber", "Value": "LHG31AA5TX" },
          { "Name": "PhoneNumber", "Value": 254712345678 },
          { "Name": "TransactionDate", "Value": 20240101120000 }
        ]
      }
    }
  }
}`;

const AIRTEL_PAYLOAD = `// Airtel sends this to your callbackUrl:
{
  "transaction": {
    "id": "txn-airtel-001",
    "airtel_money_id": "am-001",
    "status_code": "TS",     // TS=success, TF=failed, TP=pending, TI=initiated
    "amount": "2000",
    "currency": "UGX",
    "msisdn": "256751000000",
    "transaction_date": "2024-01-01T12:00:00Z"
  }
}`;

const PROVIDERS_WEBHOOK = [
  { id: "mtn",    name: "MTN MoMo",     supported: true,  payload: MTN_PAYLOAD },
  { id: "mpesa",  name: "M-Pesa",       supported: true,  payload: MPESA_PAYLOAD },
  { id: "airtel", name: "Airtel Money", supported: true,  payload: AIRTEL_PAYLOAD },
  { id: "orange", name: "Orange Money", supported: "generic", payload: null },
  { id: "vodacom",name: "Vodacom",      supported: "generic", payload: null },
  { id: "wave",   name: "Wave",         supported: "generic", payload: null },
];

export default function Webhooks() {
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 space-y-12">
      {/* Header */}
      <div>
        <Badge variant="secondary" className="mb-3 font-mono">afrilink.parseWebhook()</Badge>
        <h1 className="text-3xl font-bold mb-3">Webhooks</h1>
        <p className="text-muted-foreground leading-relaxed">
          Each provider sends payment results to your callback URL in a different format.
          <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded mx-1">parseWebhook()</code>
          normalizes them into one consistent object — so your business logic only needs to handle one format.
        </p>
      </div>

      {/* Normalized shape */}
      <section>
        <h2 className="text-xl font-bold mb-3">Normalized Output</h2>
        <CodeBlock code={PARSE_CODE} language="javascript" filename="webhook-shape.js" />
      </section>

      <Separator />

      {/* Express setup */}
      <section>
        <h2 className="text-xl font-bold mb-2">Express.js Setup</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Register a route for each provider's webhook URL. AfriLink normalizes the body before your handler runs.
        </p>
        <CodeBlock code={EXPRESS_CODE} language="javascript" filename="webhook-server.js" />
      </section>

      <Separator />

      {/* Provider support */}
      <section>
        <h2 className="text-xl font-bold mb-4">Provider Support</h2>
        <div className="rounded-md border border-border overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Provider</th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Support</th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Notes</th>
              </tr>
            </thead>
            <tbody>
              {PROVIDERS_WEBHOOK.map((p, i) => (
                <tr key={p.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <ProviderLogo provider={p.id} size="sm" />
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {p.supported === true ? (
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0">Full</Badge>
                    ) : (
                      <Badge variant="secondary">Generic parser</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {p.supported === true
                      ? "Field mapping validated against live payloads"
                      : "Uses generic id/status/amount field detection"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Separator />

      {/* Raw payloads */}
      <section>
        <h2 className="text-xl font-bold mb-4">Raw Provider Payloads</h2>
        <p className="text-sm text-muted-foreground mb-6">
          These are the actual webhook bodies each provider sends. AfriLink maps them to the normalized format automatically.
        </p>
        <div className="space-y-6">
          {PROVIDERS_WEBHOOK.filter((p) => p.payload).map((p) => (
            <div key={p.id}>
              <div className="flex items-center gap-2 mb-2">
                <ProviderLogo provider={p.id} size="sm" />
                <h3 className="text-sm font-semibold">{p.name} Payload</h3>
              </div>
              <CodeBlock
                code={p.payload!}
                language="javascript"
                filename={`${p.id}-webhook.json`}
                data-testid={`payload-${p.id}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Best practices */}
      <section>
        <h2 className="text-xl font-bold mb-4">Best Practices</h2>
        <div className="space-y-3">
          {[
            { title: "Always respond 200 immediately", desc: "Respond with 200 OK before processing the event to avoid provider timeouts and duplicate callbacks." },
            { title: "Store the raw payload", desc: "The normalized event includes a raw field. Store it for debugging and auditing." },
            { title: "Use verify() as a fallback", desc: "If your webhook handler misses an event, call client.verify({ transactionId }) to poll the status directly." },
            { title: "Idempotency keys", desc: "Use transactionId as an idempotency key to prevent double-processing in case of duplicate callbacks." },
          ].map((tip) => (
            <div key={tip.title} className="rounded-md border border-border bg-card p-4">
              <p className="font-medium text-sm mb-1">{tip.title}</p>
              <p className="text-sm text-muted-foreground">{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
