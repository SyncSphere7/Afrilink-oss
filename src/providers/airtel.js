/**
 * AfriLink OSS — Airtel Money Provider
 * Supports: UG, KE, TZ, RW, MW, ZM, MG, CD
 */

const axios = require('axios');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

const BASE_URLS = {
  sandbox:    'https://openapiuat.airtel.africa',
  production: 'https://openapi.airtel.africa',
};

class AirtelProvider {
  /**
   * @param {object} config
   * @param {string} config.apiKey      - Client ID
   * @param {string} config.apiSecret   - Client Secret
   * @param {string} config.country     - ISO country code (UG, KE, TZ, etc.)
   * @param {string} [config.currency]  - Default currency
   * @param {'sandbox'|'production'} config.environment
   */
  constructor(config) {
    this.clientId     = config.apiKey;
    this.clientSecret = config.apiSecret;
    this.country      = config.country;
    this.currency     = config.currency || this._defaultCurrency(config.country);
    this.environment  = config.environment;
    this.baseURL      = BASE_URLS[config.environment] || BASE_URLS.sandbox;
    this.provider     = 'airtel';

    this._token       = null;
    this._tokenExpiry = null;

    this.http = axios.create({ baseURL: this.baseURL });
  }

  _defaultCurrency(country) {
    const map = { UG: 'UGX', KE: 'KES', TZ: 'TZS', RW: 'RWF', MW: 'MWK', ZM: 'ZMW', MG: 'MGA', CD: 'CDF' };
    return map[country] || 'USD';
  }

  async _getToken() {
    const now = Date.now();
    if (this._token && this._tokenExpiry && now < this._tokenExpiry) return this._token;
    try {
      const res = await this.http.post(
        '/auth/oauth2/token',
        { grant_type: 'client_credentials', client_id: this.clientId, client_secret: this.clientSecret },
        { headers: { 'Content-Type': 'application/json' } }
      );
      this._token       = res.data.access_token;
      const expiresIn   = parseInt(res.data.expires_in) || 3600;
      this._tokenExpiry = now + (expiresIn - 60) * 1000;
      return this._token;
    } catch (err) {
      throw new AuthError('Failed to obtain Airtel Money access token', {
        provider: this.provider, statusCode: err.response?.status, raw: err.response?.data,
      });
    }
  }

  _authHeaders(token) {
    return {
      Authorization: `Bearer ${token}`,
      'X-Country':   this.country,
      'X-Currency':  this.currency,
      'Content-Type': 'application/json',
    };
  }

  /**
   * Collect payment from customer.
   * @param {{ phone, amount, currency, reference, callbackUrl }} params
   */
  async collect({ phone, amount, currency, reference, callbackUrl }) {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/merchant/v1/payments/',
        {
          reference,
          subscriber: { country: this.country, currency: currency || this.currency, msisdn: phone },
          transaction: { amount, country: this.country, currency: currency || this.currency, id: reference },
        },
        { headers: this._authHeaders(token) }
      );
      const d = res.data?.data?.transaction || res.data;
      return {
        transactionId: d.id || d.airtel_money_id || reference,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'collect');
    }
  }

  /**
   * Disburse funds to a mobile wallet.
   * @param {{ phone, amount, currency, reference, note }} params
   */
  async disburse({ phone, amount, currency, reference, note }) {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/standard/v1/disbursements/',
        {
          payee: { msisdn: phone },
          reference: reference || `af-${Date.now()}`,
          pin: '',
          transaction: { amount, id: reference || `af-${Date.now()}`, type: 'B2C' },
        },
        { headers: this._authHeaders(token) }
      );
      const d = res.data?.data?.transaction || res.data;
      return {
        transactionId: d.id || reference,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'disburse');
    }
  }

  /**
   * Get account balance.
   */
  async balance() {
    const token = await this._getToken();
    try {
      const res = await this.http.get('/standard/v1/users/balance', {
        headers: this._authHeaders(token),
      });
      const d = res.data?.data || res.data;
      return {
        balance:  d.balance,
        currency: this.currency,
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'balance');
    }
  }

  /**
   * Verify transaction status.
   * @param {{ transactionId }} params
   */
  async verify({ transactionId }) {
    const token = await this._getToken();
    try {
      const res = await this.http.get(`/standard/v1/payments/${transactionId}`, {
        headers: this._authHeaders(token),
      });
      const d = res.data?.data?.transaction || res.data;
      return {
        transactionId,
        status: d.status?.toLowerCase() || 'unknown',
        amount: d.amount,
        currency: this.currency,
        provider: this.provider,
        raw: d,
      };
    } catch (err) {
      this._handleError(err, 'verify');
    }
  }

  _handleError(err, method) {
    const status = err.response?.status;
    const data   = err.response?.data;
    if (status === 401 || status === 403) {
      throw new AuthError(`Airtel Money auth error on ${method}`, { provider: this.provider, statusCode: status, raw: data });
    }
    if (!err.response) {
      throw new NetworkError(`Airtel Money network error on ${method}: ${err.message}`, { provider: this.provider, raw: err.message });
    }
    throw new ProviderError(`Airtel Money error on ${method}: ${data?.message || err.message}`, { provider: this.provider, statusCode: status, raw: data });
  }
}

module.exports = AirtelProvider;
