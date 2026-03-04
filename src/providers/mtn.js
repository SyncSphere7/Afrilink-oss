/**
 * AfriLink OSS — MTN MoMo Provider
 * Supports: UG, GH, RW, ZM, CM, CI, BJ, GN
 */

const axios = require('axios');
const { randomUUID: uuidv4 } = require('crypto');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

const BASE_URLS = {
  sandbox:    'https://sandbox.momodeveloper.mtn.com',
  production: 'https://momodeveloper.mtn.com',
};

class MtnProvider {
  /**
   * @param {object} config
   * @param {string} config.apiKey       - MTN API User ID
   * @param {string} config.apiSecret    - MTN API Key (secret)
   * @param {string} config.subscriptionKey - Ocp-Apim-Subscription-Key
   * @param {string} config.country      - ISO country code
   * @param {'sandbox'|'production'} config.environment
   */
  constructor(config) {
    this.apiKey          = config.apiKey;
    this.apiSecret       = config.apiSecret;
    this.subscriptionKey = config.subscriptionKey || config.apiKey;
    this.country         = config.country;
    this.environment     = config.environment;
    this.baseURL         = BASE_URLS[config.environment] || BASE_URLS.sandbox;
    this.provider        = 'mtn';

    this._token          = null;
    this._tokenExpiry    = null;

    this.http = axios.create({ baseURL: this.baseURL });
  }

  /** Encode credentials as Base64 for Basic auth */
  _basicAuth() {
    return Buffer.from(`${this.apiKey}:${this.apiSecret}`).toString('base64');
  }

  /** Fetch or refresh OAuth2 token with auto-expiry handling */
  async _getToken(product = 'collection') {
    const now = Date.now();
    if (this._token && this._tokenExpiry && now < this._tokenExpiry) {
      return this._token;
    }
    try {
      const res = await this.http.post(`/${product}/token/`, null, {
        headers: {
          Authorization:             `Basic ${this._basicAuth()}`,
          'Ocp-Apim-Subscription-Key': this.subscriptionKey,
        },
      });
      this._token       = res.data.access_token;
      const expiresIn   = res.data.expires_in || 3600;
      this._tokenExpiry = now + (expiresIn - 60) * 1000;
      return this._token;
    } catch (err) {
      throw new AuthError('Failed to obtain MTN MoMo access token', {
        provider: this.provider,
        statusCode: err.response?.status,
        raw: err.response?.data,
      });
    }
  }

  /**
   * Request a payment (collections).
   * @param {{ phone, amount, currency, reference, callbackUrl }} params
   * @returns {{ transactionId, status, provider }}
   */
  async collect({ phone, amount, currency, reference, callbackUrl }) {
    const token      = await this._getToken('collection');
    const referenceId = uuidv4();

    try {
      await this.http.post(
        '/collection/v1_0/requesttopay',
        {
          amount:      String(amount),
          currency,
          externalId:  reference || uuidv4(),
          payer:       { partyIdType: 'MSISDN', partyId: phone },
          payerMessage: 'Payment via AfriLink OSS',
          payeeNote:   reference || 'AfriLink payment',
          ...(callbackUrl ? { callbackUrl } : {}),
        },
        {
          headers: {
            Authorization:               `Bearer ${token}`,
            'X-Reference-Id':            referenceId,
            'X-Target-Environment':      this.environment,
            'Ocp-Apim-Subscription-Key': this.subscriptionKey,
            'Content-Type':              'application/json',
          },
        }
      );
      return { transactionId: referenceId, status: 'pending', provider: this.provider };
    } catch (err) {
      this._handleError(err, 'collect');
    }
  }

  /**
   * Transfer funds to a mobile money account (disbursements).
   * @param {{ phone, amount, currency, reference, note }} params
   * @returns {{ transactionId, status, provider }}
   */
  async disburse({ phone, amount, currency, reference, note }) {
    const token       = await this._getToken('disbursement');
    const referenceId = uuidv4();

    try {
      await this.http.post(
        '/disbursement/v1_0/transfer',
        {
          amount:      String(amount),
          currency,
          externalId:  reference || uuidv4(),
          payee:       { partyIdType: 'MSISDN', partyId: phone },
          payerMessage: note || 'Disbursement via AfriLink OSS',
          payeeNote:   note || 'AfriLink disbursement',
        },
        {
          headers: {
            Authorization:               `Bearer ${token}`,
            'X-Reference-Id':            referenceId,
            'X-Target-Environment':      this.environment,
            'Ocp-Apim-Subscription-Key': this.subscriptionKey,
            'Content-Type':              'application/json',
          },
        }
      );
      return { transactionId: referenceId, status: 'pending', provider: this.provider };
    } catch (err) {
      this._handleError(err, 'disburse');
    }
  }

  /**
   * Get account balance.
   * @returns {{ balance, currency, provider }}
   */
  async balance() {
    const token = await this._getToken('collection');
    try {
      const res = await this.http.get('/collection/v1_0/account/balance', {
        headers: {
          Authorization:               `Bearer ${token}`,
          'X-Target-Environment':      this.environment,
          'Ocp-Apim-Subscription-Key': this.subscriptionKey,
        },
      });
      return {
        balance:  parseFloat(res.data.availableBalance),
        currency: res.data.currency,
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'balance');
    }
  }

  /**
   * Verify a transaction status.
   * @param {{ transactionId }} params
   * @returns {{ transactionId, status, amount, currency, provider }}
   */
  async verify({ transactionId }) {
    const token = await this._getToken('collection');
    try {
      const res = await this.http.get(
        `/collection/v1_0/requesttopay/${transactionId}`,
        {
          headers: {
            Authorization:               `Bearer ${token}`,
            'X-Target-Environment':      this.environment,
            'Ocp-Apim-Subscription-Key': this.subscriptionKey,
          },
        }
      );
      const d = res.data;
      return {
        transactionId,
        status:   d.status?.toLowerCase() || 'unknown',
        amount:   parseFloat(d.amount),
        currency: d.currency,
        phone:    d.payer?.partyId,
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
      throw new AuthError(`MTN MoMo auth error on ${method}`, { provider: this.provider, statusCode: status, raw: data });
    }
    if (!err.response) {
      throw new NetworkError(`MTN MoMo network error on ${method}: ${err.message}`, { provider: this.provider, raw: err.message });
    }
    throw new ProviderError(`MTN MoMo error on ${method}: ${data?.message || err.message}`, { provider: this.provider, statusCode: status, raw: data });
  }
}

module.exports = MtnProvider;
