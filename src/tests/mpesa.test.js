/**
 * AfriLink OSS — M-Pesa Tests
 */

const axios = require('axios');
jest.mock('axios');

const MpesaProvider = require('../providers/mpesa');
const { AuthError, ProviderError, NetworkError } = require('../core/errors');
const { parseWebhook } = require('../core/webhooks');

const mockConfig = {
  apiKey:      'consumer-key',
  apiSecret:   'consumer-secret',
  shortcode:   '174379',
  passkey:     'test-passkey',
  country:     'KE',
  environment: 'sandbox',
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.create.mockReturnValue(axios);
});

describe('MpesaProvider', () => {
  describe('collect() — STK Push', () => {
    it('should send an STK push and return CheckoutRequestID', async () => {
      axios.get.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: '3600' } });
      axios.post.mockResolvedValueOnce({
        data: { CheckoutRequestID: 'ws_CO_123', MerchantRequestID: 'mr_456', ResponseCode: '0' },
      });

      const provider = new MpesaProvider(mockConfig);
      const result = await provider.collect({
        phone: '254712345678', amount: 100, currency: 'KES', reference: 'ORDER-KE-001',
        callbackUrl: 'https://example.com/cb',
      });

      expect(result.transactionId).toBe('ws_CO_123');
      expect(result.status).toBe('pending');
      expect(result.provider).toBe('mpesa');
    });

    it('should throw AuthError on 401', async () => {
      axios.get.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: '3600' } });
      axios.post.mockRejectedValueOnce({ response: { status: 401, data: {} } });

      const provider = new MpesaProvider(mockConfig);
      await expect(provider.collect({ phone: '254712345678', amount: 100, currency: 'KES', reference: 'R1' }))
        .rejects.toThrow(AuthError);
    });

    it('should throw NetworkError when no response', async () => {
      axios.get.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: '3600' } });
      axios.post.mockRejectedValueOnce({ message: 'ECONNREFUSED' });

      const provider = new MpesaProvider(mockConfig);
      await expect(provider.collect({ phone: '254712345678', amount: 100, currency: 'KES', reference: 'R1' }))
        .rejects.toThrow(NetworkError);
    });
  });

  describe('balance()', () => {
    it('should return balance query status', async () => {
      axios.get.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: '3600' } });
      axios.post.mockResolvedValueOnce({ data: { ResponseCode: '0', ResponseDescription: 'Accept the service request successfully.' } });

      const provider = new MpesaProvider(mockConfig);
      const result = await provider.balance();
      expect(result.provider).toBe('mpesa');
      expect(result.status).toBe('pending');
    });
  });

  describe('verify()', () => {
    it('should return transaction status', async () => {
      axios.get.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: '3600' } });
      axios.post.mockResolvedValueOnce({
        data: { ResponseCode: '0', ResponseDescription: 'The service request is processed successfully.' },
      });

      const provider = new MpesaProvider(mockConfig);
      const result = await provider.verify({ transactionId: 'LHG31AA5TX' });
      expect(result.transactionId).toBe('LHG31AA5TX');
      expect(result.provider).toBe('mpesa');
    });
  });

  describe('parseWebhook() — M-Pesa format', () => {
    it('should parse a successful STK push callback', () => {
      const body = {
        Body: {
          stkCallback: {
            ResultCode: 0,
            CheckoutRequestID: 'ws_CO_123',
            CallbackMetadata: {
              Item: [
                { Name: 'Amount', Value: 100 },
                { Name: 'MpesaReceiptNumber', Value: 'LHG31AA5TX' },
                { Name: 'PhoneNumber', Value: 254712345678 },
                { Name: 'TransactionDate', Value: 20240101120000 },
              ],
            },
          },
        },
      };
      const result = parseWebhook('mpesa', body);
      expect(result.status).toBe('success');
      expect(result.transactionId).toBe('LHG31AA5TX');
      expect(result.amount).toBe(100);
      expect(result.provider).toBe('mpesa');
    });

    it('should parse a failed STK push callback', () => {
      const body = {
        Body: {
          stkCallback: {
            ResultCode: 1032,
            ResultDesc: 'Request cancelled by user',
            CheckoutRequestID: 'ws_CO_456',
          },
        },
      };
      const result = parseWebhook('mpesa', body);
      expect(result.status).toBe('failed');
    });

    it('should parse a raw string body', () => {
      const body = JSON.stringify({
        Body: { stkCallback: { ResultCode: 0, CheckoutRequestID: 'ws_CO_789', CallbackMetadata: { Item: [] } } },
      });
      const result = parseWebhook('mpesa', body);
      expect(result.provider).toBe('mpesa');
    });
  });
});
