/**
 * AfriLink OSS — Airtel Money Tests
 */

const axios = require('axios');
jest.mock('axios');

const AirtelProvider = require('../providers/airtel');
const { AuthError, NetworkError } = require('../core/errors');
const { parseWebhook } = require('../core/webhooks');

const mockConfig = {
  apiKey:      'airtel-client-id',
  apiSecret:   'airtel-client-secret',
  country:     'UG',
  environment: 'sandbox',
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.create.mockReturnValue(axios);
});

describe('AirtelProvider', () => {
  describe('collect()', () => {
    it('should initiate a collection', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockResolvedValueOnce({ data: { data: { transaction: { id: 'txn-001', status: 'TS' } } } });

      const provider = new AirtelProvider(mockConfig);
      const result = await provider.collect({
        phone: '256751000000', amount: 2000, currency: 'UGX', reference: 'REF-A1',
      });

      expect(result.transactionId).toBeDefined();
      expect(result.status).toBe('pending');
      expect(result.provider).toBe('airtel');
    });

    it('should throw AuthError on 401', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockRejectedValueOnce({ response: { status: 401, data: {} } });

      const provider = new AirtelProvider(mockConfig);
      await expect(provider.collect({ phone: '256751000000', amount: 2000, currency: 'UGX', reference: 'R1' }))
        .rejects.toThrow(AuthError);
    });

    it('should throw NetworkError on connection failure', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockRejectedValueOnce({ message: 'ENOTFOUND' });

      const provider = new AirtelProvider(mockConfig);
      await expect(provider.collect({ phone: '256751000000', amount: 2000, currency: 'UGX', reference: 'R1' }))
        .rejects.toThrow(NetworkError);
    });
  });

  describe('balance()', () => {
    it('should return the account balance', async () => {
      axios.post.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } });
      axios.get.mockResolvedValueOnce({ data: { data: { balance: '50000' } } });

      const provider = new AirtelProvider(mockConfig);
      const result = await provider.balance();
      expect(result.balance).toBe('50000');
      expect(result.provider).toBe('airtel');
    });
  });

  describe('parseWebhook() — Airtel format', () => {
    it('should parse a successful Airtel webhook', () => {
      const body = {
        transaction: {
          id:               'txn-airtel-001',
          airtel_money_id:  'am-001',
          status_code:      'TS',
          amount:           '2000',
          currency:         'UGX',
          msisdn:           '256751000000',
          transaction_date: '2024-01-01T12:00:00Z',
        },
      };
      const result = parseWebhook('airtel', body);
      expect(result.status).toBe('success');
      expect(result.transactionId).toBe('txn-airtel-001');
      expect(result.amount).toBe(2000);
      expect(result.provider).toBe('airtel');
    });

    it('should parse a failed Airtel webhook', () => {
      const body = { transaction: { id: 'txn-002', status_code: 'TF', amount: '1000' } };
      const result = parseWebhook('airtel', body);
      expect(result.status).toBe('failed');
    });
  });
});
