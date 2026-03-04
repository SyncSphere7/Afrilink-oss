/**
 * AfriLink OSS — Wave Provider
 * Supports: SN, CI, ML, BF, UG
 * Auth: Bearer API key (no OAuth)
 */

const axios = require('axios');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

const BASE_URL = 'https://api.wave.com';

class WaveProvider {
  /**
   * @param {object} config
   * @param {string} config.apiKey    - Wave API Key
   * @param {string} config.country   - ISO country code
   * @param {'sandbox'|'production'} config.environment
   */
  constructor(config) {
    this.apiKey      = config.apiKey;
    this.country     = config.country;
    this.environment = config.environment;
    this.baseURL     = BASE_URL;
    this.provider    = 'wave';

    this.http = axios.create({
      baseURL: this.baseURL,
      headers: {
        Authorization:  `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Create a checkout session (collect payment).
   * @param {{ phone, amount, currency, reference, callbackUrl }} params
   */
  async collect({ phone, amount, currency, reference, callbackUrl }) {
    try {
      const res = await this.http.post('/v1/checkout/sessions', {
        currency:    currency || 'XOF',
        amount:      String(amount),
        client_reference: reference || `af-${Date.now()}`,
        success_url: callbackUrl || 'https://example.com/success',
        error_url:   'https://example.com/error',
        ...(phone ? { restricted_to: phone } : {}),
      });
      return {
        transactionId: res.data.id,
        checkoutUrl:   res.data.wave_launch_url,
        status:        'pending',
        provider:      this.provider,
      };
    } catch (err) {
      this._handleError(err, 'collect');
    }
  }

  /**
   * Disburse funds via Wave.
   * TODO: Wave B2C payout endpoint — check https://docs.wave.com for availability.
   */
  async disburse({ phone, amount, currency, reference, note }) {
    try {
      const res = await this.http.post('/v1/payout', {
        currency:    currency || 'XOF',
        amount:      String(amount),
        mobile:      phone,
        description: note || 'AfriLink disbursement',
        reference:   reference || `af-${Date.now()}`,
      });
      return {
        transactionId: res.data.id || reference,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'disburse');
    }
  }

  /**
   * Get account balance.
   * TODO: Verify endpoint availability with Wave credentials.
   */
  async balance() {
    try {
      const res = await this.http.get('/v1/balance');
      return {
        balance:  res.data.amount,
        currency: res.data.currency || 'XOF',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'balance');
    }
  }

  /**
   * Verify a checkout session status.
   * @param {{ transactionId }} params
   */
  async verify({ transactionId }) {
    try {
      const res = await this.http.get(`/v1/checkout/sessions/${transactionId}`);
      const d   = res.data;
      return {
        transactionId,
        status:   d.payment_status?.toLowerCase() || 'unknown',
        amount:   d.amount ? parseFloat(d.amount) : null,
        currency: d.currency,
        provider: this.provider,
        raw:      d,
      };
    } catch (err) {
      this._handleError(err, 'verify');
    }
  }

  _handleError(err, method) {
    const status = err.response?.status;
    const data   = err.response?.data;
    if (status === 401 || status === 403) {
      throw new AuthError(`Wave auth error on ${method}. Check your API key.`, { provider: this.provider, statusCode: status, raw: data });
    }
    if (!err.response) {
      throw new NetworkError(`Wave network error on ${method}: ${err.message}`, { provider: this.provider, raw: err.message });
    }
    throw new ProviderError(`Wave error on ${method}: ${data?.message || err.message}`, { provider: this.provider, statusCode: status, raw: data });
  }
}

module.exports = WaveProvider;
