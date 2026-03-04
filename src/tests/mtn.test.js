/**
 * AfriLink OSS — MTN MoMo Tests
 */

const axios = require('axios');
jest.mock('axios');

const MtnProvider = require('../providers/mtn');
const { AuthError, ProviderError, NetworkError } = require('../core/errors');
const { parseWebhook } = require('../core/webhooks');

const mockConfig = {
  apiKey:          'test-api-key',
  apiSecret:       'test-api-secret',
  subscriptionKey: 'test-subscription-key',
  country:         'UG',
  environment:     'sandbox',
};

let create;
beforeAll(() => {
  create = axios.create;
  axios.create.mockReturnValue(axios);
});

beforeEach(() => {
  jest.clearAllMocks();
  axios.create.mockReturnValue(axios);
});

describe('MtnProvider', () => {
  describe('collect()', () => {
    it('should initiate a collection and return a transactionId', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockResolvedValueOnce({});

      const provider = new MtnProvider(mockConfig);
      const result = await provider.collect({
        phone: '256700000000', amount: 5000, currency: 'UGX', reference: 'REF-001',
      });

      expect(result.transactionId).toBeDefined();
      expect(result.status).toBe('pending');
      expect(result.provider).toBe('mtn');
    });

    it('should throw AuthError on 401', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockRejectedValueOnce({ response: { status: 401, data: { message: 'Unauthorized' } } });

      const provider = new MtnProvider(mockConfig);
      await expect(provider.collect({ phone: '256700000000', amount: 5000, currency: 'UGX', reference: 'R1' }))
        .rejects.toThrow(AuthError);
    });

    it('should throw NetworkError on no response', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockRejectedValueOnce({ message: 'Network Error' });

      const provider = new MtnProvider(mockConfig);
      await expect(provider.collect({ phone: '256700000000', amount: 5000, currency: 'UGX', reference: 'R1' }))
        .rejects.toThrow(NetworkError);
    });
  });

  describe('disburse()', () => {
    it('should initiate a disbursement', async () => {
      axios.post
        .mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } })
        .mockResolvedValueOnce({});

      const provider = new MtnProvider(mockConfig);
      const result = await provider.disburse({
        phone: '256700000000', amount: 1000, currency: 'UGX', reference: 'DIS-001',
      });

      expect(result.transactionId).toBeDefined();
      expect(result.status).toBe('pending');
    });
  });

  describe('balance()', () => {
    it('should return account balance', async () => {
      axios.post.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } });
      axios.get.mockResolvedValueOnce({ data: { availableBalance: '10000', currency: 'UGX' } });

      const provider = new MtnProvider(mockConfig);
      const result = await provider.balance();

      expect(result.balance).toBe(10000);
      expect(result.currency).toBe('UGX');
      expect(result.provider).toBe('mtn');
    });
  });

  describe('verify()', () => {
    it('should verify a transaction status', async () => {
      axios.post.mockResolvedValueOnce({ data: { access_token: 'tok', expires_in: 3600 } });
      axios.get.mockResolvedValueOnce({
        data: { status: 'SUCCESSFUL', amount: '5000', currency: 'UGX', payer: { partyId: '256700000000' } },
      });

      const provider = new MtnProvider(mockConfig);
      const result = await provider.verify({ transactionId: 'test-uuid-1234' });

      expect(result.transactionId).toBe('test-uuid-1234');
      expect(result.status).toBe('successful');
      expect(result.amount).toBe(5000);
    });
  });

  describe('parseWebhook() - MTN format', () => {
    it('should parse a successful MTN webhook', () => {
      const body = {
        referenceId: 'ref-001',
        externalId:  'ext-001',
        status:      'SUCCESSFUL',
        amount:      '5000',
        currency:    'UGX',
        payer:       { partyId: '256700000000' },
        requestTime: '2024-01-01T00:00:00Z',
      };
      const result = parseWebhook('mtn', body);
      expect(result.status).toBe('success');
      expect(result.amount).toBe(5000);
      expect(result.phone).toBe('256700000000');
      expect(result.provider).toBe('mtn');
    });

    it('should map FAILED status correctly', () => {
      const body = { status: 'FAILED', amount: '1000', currency: 'UGX' };
      const result = parseWebhook('mtn', body);
      expect(result.status).toBe('failed');
    });
  });
});
