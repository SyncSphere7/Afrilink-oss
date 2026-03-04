/**
 * AfriLink OSS — Vodacom M-Pesa Provider
 * Supports: TZ, ZA, MZ
 *
 * Note: Live endpoint confirmation pending. Skeleton with standard OAuth2 pattern.
 */

const axios = require('axios');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

const BASE_URLS = {
  sandbox:    'https://openapi.vodacom.com/sandbox',
  production: 'https://openapi.vodacom.com',
};

class VodacomProvider {
  /**
   * @param {object} config
   * @param {string} config.apiKey      - Client ID
   * @param {string} config.apiSecret   - Client Secret
   * @param {string} config.country     - ISO country code
   * @param {'sandbox'|'production'} config.environment
   */
  constructor(config) {
    this.clientId     = config.apiKey;
    this.clientSecret = config.apiSecret;
    this.country      = config.country;
    this.environment  = config.environment;
    this.baseURL      = BASE_URLS[config.environment] || BASE_URLS.sandbox;
    this.provider     = 'vodacom';

    this._token       = null;
    this._tokenExpiry = null;

    this.http = axios.create({ baseURL: this.baseURL });
  }

  _basicAuth() {
    return Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
  }

  async _getToken() {
    const now = Date.now();
    if (this._token && this._tokenExpiry && now < this._tokenExpiry) return this._token;
    try {
      const res = await this.http.post(
        '/oauth/token',
        'grant_type=client_credentials',
        {
          headers: {
            Authorization:  `Basic ${this._basicAuth()}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );
      this._token       = res.data.access_token;
      const expiresIn   = parseInt(res.data.expires_in) || 3600;
      this._tokenExpiry = now + (expiresIn - 60) * 1000;
      return this._token;
    } catch (err) {
      throw new AuthError('Failed to obtain Vodacom access token', {
        provider: this.provider, statusCode: err.response?.status, raw: err.response?.data,
      });
    }
  }

  /**
   * Collect payment from customer.
   * TODO: Confirm exact endpoint path with Vodacom live credentials.
   * @param {{ phone, amount, currency, reference, callbackUrl }} params
   */
  async collect({ phone, amount, currency, reference, callbackUrl }) {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/mpesa/v2/payments',
        {
          msisdn:       phone,
          amount:       String(amount),
          currency:     currency || 'TZS',
          reference:    reference || `af-${Date.now()}`,
          callbackUrl:  callbackUrl || 'https://example.com/callback',
          description:  'AfriLink OSS payment',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return {
        transactionId: res.data.transactionId || reference,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'collect');
    }
  }

  /**
   * Disburse funds.
   * TODO: Confirm exact endpoint path with Vodacom live credentials.
   */
  async disburse({ phone, amount, currency, reference, note }) {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/mpesa/v2/disbursements',
        {
          msisdn:      phone,
          amount:      String(amount),
          currency:    currency || 'TZS',
          reference:   reference || `af-${Date.now()}`,
          description: note || 'AfriLink OSS disbursement',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return {
        transactionId: res.data.transactionId || reference,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'disburse');
    }
  }

  /**
   * Account balance.
   * TODO: Confirm exact endpoint path with Vodacom live credentials.
   */
  async balance() {
    const token = await this._getToken();
    try {
      const res = await this.http.get('/mpesa/v2/balance', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return {
        balance:  res.data.balance,
        currency: res.data.currency || 'TZS',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'balance');
    }
  }

  /**
   * Verify transaction status.
   * TODO: Confirm exact endpoint path with Vodacom live credentials.
   */
  async verify({ transactionId }) {
    const token = await this._getToken();
    try {
      const res = await this.http.get(`/mpesa/v2/payments/${transactionId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return {
        transactionId,
        status:   res.data.status?.toLowerCase() || 'unknown',
        provider: this.provider,
        raw:      res.data,
      };
    } catch (err) {
      this._handleError(err, 'verify');
    }
  }

  _handleError(err, method) {
    const status = err.response?.status;
    const data   = err.response?.data;
    if (status === 401 || status === 403) {
      throw new AuthError(`Vodacom auth error on ${method}`, { provider: this.provider, statusCode: status, raw: data });
    }
    if (!err.response) {
      throw new NetworkError(`Vodacom network error on ${method}: ${err.message}`, { provider: this.provider, raw: err.message });
    }
    throw new ProviderError(`Vodacom error on ${method}: ${data?.message || err.message}`, { provider: this.provider, statusCode: status, raw: data });
  }
}

module.exports = VodacomProvider;
