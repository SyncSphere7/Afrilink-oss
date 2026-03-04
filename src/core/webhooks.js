/**
 * AfriLink OSS — Webhook Parser
 * Normalizes provider webhook payloads into a standard object.
 */

const { ValidationError, ProviderError } = require('./errors');

/**
 * Parse and normalize a webhook payload from a payment provider.
 *
 * @param {'mtn'|'mpesa'|'airtel'|'orange'|'vodacom'|'wave'} provider
 * @param {object|string} rawBody - Raw request body (parsed JSON or string)
 * @param {object} headers - HTTP request headers
 * @returns {{ transactionId, status, amount, currency, phone, provider, timestamp, raw }}
 */
function parseWebhook(provider, rawBody, headers = {}) {
  if (!provider) throw new ValidationError('provider is required for webhook parsing');

  const body = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;

  switch (provider.toLowerCase()) {
    case 'mtn':
      return parseMtnWebhook(body, headers);
    case 'mpesa':
      return parseMpesaWebhook(body, headers);
    case 'airtel':
      return parseAirtelWebhook(body, headers);
    case 'orange':
    case 'vodacom':
    case 'wave':
      return parseGenericWebhook(provider, body, headers);
    default:
      throw new ValidationError(`Unsupported provider for webhook parsing: ${provider}`);
  }
}

function parseMtnWebhook(body, headers) {
  const statusMap = {
    SUCCESSFUL: 'success',
    FAILED: 'failed',
    PENDING: 'pending',
    REJECTED: 'rejected',
  };
  return {
    transactionId: body.referenceId || body.externalId || null,
    status: statusMap[body.status] || body.status?.toLowerCase() || 'unknown',
    amount: body.amount ? parseFloat(body.amount) : null,
    currency: body.currency || null,
    phone: body.payer?.partyId || null,
    provider: 'mtn',
    timestamp: body.requestTime || new Date().toISOString(),
    raw: body,
  };
}

function parseMpesaWebhook(body, headers) {
  const stk = body.Body?.stkCallback || {};
  const resultCode = stk.ResultCode;
  const statusMap = { 0: 'success' };
  const status = statusMap[resultCode] !== undefined ? statusMap[resultCode] : 'failed';

  const items = stk.CallbackMetadata?.Item || [];
  const getItem = (name) => items.find((i) => i.Name === name)?.Value ?? null;

  return {
    transactionId: getItem('MpesaReceiptNumber') || stk.CheckoutRequestID || null,
    status,
    amount: getItem('Amount'),
    currency: 'KES',
    phone: getItem('PhoneNumber') ? String(getItem('PhoneNumber')) : null,
    provider: 'mpesa',
    timestamp: getItem('TransactionDate') ? String(getItem('TransactionDate')) : new Date().toISOString(),
    raw: body,
  };
}

function parseAirtelWebhook(body, headers) {
  const statusMap = {
    TS: 'success',
    TF: 'failed',
    TP: 'pending',
    TI: 'initiated',
  };
  const txn = body.transaction || body;
  return {
    transactionId: txn.id || txn.airtel_money_id || null,
    status: statusMap[txn.status_code] || txn.status?.toLowerCase() || 'unknown',
    amount: txn.amount ? parseFloat(txn.amount) : null,
    currency: txn.currency || null,
    phone: txn.msisdn || null,
    provider: 'airtel',
    timestamp: txn.transaction_date || new Date().toISOString(),
    raw: body,
  };
}

function parseGenericWebhook(provider, body, headers) {
  return {
    transactionId: body.transactionId || body.transaction_id || body.id || null,
    status: (body.status || 'unknown').toLowerCase(),
    amount: body.amount ? parseFloat(body.amount) : null,
    currency: body.currency || null,
    phone: body.phone || body.msisdn || null,
    provider,
    timestamp: body.timestamp || new Date().toISOString(),
    raw: body,
  };
}

module.exports = { parseWebhook };
