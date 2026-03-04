/**
 * AfriLink OSS — M-Pesa Safaricom Daraja Provider
 * Supports: KE, TZ, MZ, CD, LS, GH, EG
 */

const axios = require('axios');
const { AuthError, NetworkError, ProviderError } = require('../core/errors');

const BASE_URLS = {
  sandbox:    'https://sandbox.safaricom.co.ke',
  production: 'https://api.safaricom.co.ke',
};

class MpesaProvider {
  /**
   * @param {object} config
   * @param {string} config.apiKey         - Consumer Key (Daraja)
   * @param {string} config.apiSecret      - Consumer Secret (Daraja)
   * @param {string} config.shortcode      - Business Short Code
   * @param {string} config.passkey        - Lipa na M-Pesa passkey
   * @param {string} config.country        - ISO country code
   * @param {'sandbox'|'production'} config.environment
   */
  constructor(config) {
    this.consumerKey    = config.apiKey;
    this.consumerSecret = config.apiSecret;
    this.shortcode      = config.shortcode;
    this.passkey        = config.passkey;
    this.country        = config.country;
    this.environment    = config.environment;
    this.baseURL        = BASE_URLS[config.environment] || BASE_URLS.sandbox;
    this.provider       = 'mpesa';

    this._token       = null;
    this._tokenExpiry = null;

    this.http = axios.create({ baseURL: this.baseURL });
  }

  _basicAuth() {
    return Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
  }

  /** Timestamp in YYYYMMDDHHmmss format */
  _timestamp() {
    return new Date().toISOString().replace(/[-T:.Z]/g, '').slice(0, 14);
  }

  /** STK Password = Base64(shortcode + passkey + timestamp) */
  _password(timestamp) {
    return Buffer.from(`${this.shortcode}${this.passkey}${timestamp}`).toString('base64');
  }

  async _getToken() {
    const now = Date.now();
    if (this._token && this._tokenExpiry && now < this._tokenExpiry) return this._token;
    try {
      const res = await this.http.get('/oauth/v1/generate?grant_type=client_credentials', {
        headers: { Authorization: `Basic ${this._basicAuth()}` },
      });
      this._token       = res.data.access_token;
      const expiresIn   = parseInt(res.data.expires_in) || 3600;
      this._tokenExpiry = now + (expiresIn - 60) * 1000;
      return this._token;
    } catch (err) {
      throw new AuthError('Failed to obtain M-Pesa access token', {
        provider: this.provider, statusCode: err.response?.status, raw: err.response?.data,
      });
    }
  }

  /**
   * STK Push — prompts user to pay on their phone.
   * @param {{ phone, amount, currency, reference, callbackUrl }} params
   */
  async collect({ phone, amount, currency, reference, callbackUrl }) {
    const token     = await this._getToken();
    const timestamp = this._timestamp();
    const password  = this._password(timestamp);

    const msisdn = String(phone).replace(/^0/, '254').replace(/^\+/, '');

    try {
      const res = await this.http.post(
        '/mpesa/stkpush/v1/processrequest',
        {
          BusinessShortCode: this.shortcode,
          Password:          password,
          Timestamp:         timestamp,
          TransactionType:   'CustomerPayBillOnline',
          Amount:            Math.round(amount),
          PartyA:            msisdn,
          PartyB:            this.shortcode,
          PhoneNumber:       msisdn,
          CallBackURL:       callbackUrl || 'https://example.com/callback',
          AccountReference:  reference || 'AfriLink',
          TransactionDesc:   reference || 'AfriLink payment',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return {
        transactionId: res.data.CheckoutRequestID,
        merchantRequestId: res.data.MerchantRequestID,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'collect');
    }
  }

  /**
   * B2C — disburse to mobile wallet.
   * @param {{ phone, amount, currency, reference, note }} params
   */
  async disburse({ phone, amount, currency, reference, note }) {
    const token  = await this._getToken();
    const msisdn = String(phone).replace(/^0/, '254').replace(/^\+/, '');
    try {
      const res = await this.http.post(
        '/mpesa/b2c/v1/paymentrequest',
        {
          InitiatorName:      this.shortcode,
          SecurityCredential: this._basicAuth(),
          CommandID:          'BusinessPayment',
          Amount:             Math.round(amount),
          PartyA:             this.shortcode,
          PartyB:             msisdn,
          Remarks:            note || 'AfriLink disbursement',
          QueueTimeOutURL:    'https://example.com/timeout',
          ResultURL:          'https://example.com/result',
          Occasion:           reference || '',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return {
        transactionId: res.data.ConversationID,
        status: 'pending',
        provider: this.provider,
      };
    } catch (err) {
      this._handleError(err, 'disburse');
    }
  }

  /**
   * Account balance query.
   */
  async balance() {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/mpesa/accountbalance/v1/query',
        {
          Initiator:          this.shortcode,
          SecurityCredential: this._basicAuth(),
          CommandID:          'AccountBalance',
          PartyA:             this.shortcode,
          IdentifierType:     '4',
          Remarks:            'Account Balance',
          QueueTimeOutURL:    'https://example.com/timeout',
          ResultURL:          'https://example.com/result',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return { raw: res.data, provider: this.provider, status: 'pending' };
    } catch (err) {
      this._handleError(err, 'balance');
    }
  }

  /**
   * Transaction status check.
   * @param {{ transactionId }} params
   */
  async verify({ transactionId }) {
    const token = await this._getToken();
    try {
      const res = await this.http.post(
        '/mpesa/transactionstatus/v1/query',
        {
          Initiator:          this.shortcode,
          SecurityCredential: this._basicAuth(),
          CommandID:          'TransactionStatusQuery',
          TransactionID:      transactionId,
          PartyA:             this.shortcode,
          IdentifierType:     '4',
          Remarks:            'Status check',
          Occasion:           '',
          QueueTimeOutURL:    'https://example.com/timeout',
          ResultURL:          'https://example.com/result',
        },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
      );
      return {
        transactionId,
        status: res.data.ResponseDescription?.toLowerCase().includes('success') ? 'success' : 'pending',
        provider: this.provider,
        raw: res.data,
      };
    } catch (err) {
      this._handleError(err, 'verify');
    }
  }

  _handleError(err, method) {
    const status = err.response?.status;
    const data   = err.response?.data;
    if (status === 401 || status === 403) {
      throw new AuthError(`M-Pesa auth error on ${method}`, { provider: this.provider, statusCode: status, raw: data });
    }
    if (!err.response) {
      throw new NetworkError(`M-Pesa network error on ${method}: ${err.message}`, { provider: this.provider, raw: err.message });
    }
    throw new ProviderError(`M-Pesa error on ${method}: ${data?.errorMessage || err.message}`, { provider: this.provider, statusCode: status, raw: data });
  }
}

module.exports = MpesaProvider;
