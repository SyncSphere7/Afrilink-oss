/**
 * AfriLink OSS — Core Client Factory
 * Validates config and returns the correct provider instance.
 */

const { ValidationError } = require('./errors');

const PROVIDER_COUNTRY_MAP = {
  mtn:      ['UG', 'GH', 'RW', 'ZM', 'CM', 'CI', 'BJ', 'GN'],
  mpesa:    ['KE', 'TZ', 'MZ', 'CD', 'LS', 'GH', 'EG'],
  airtel:   ['UG', 'KE', 'TZ', 'RW', 'MW', 'ZM', 'MG', 'CD'],
  orange:   ['CI', 'SN', 'ML', 'CM', 'GN', 'MG', 'MR'],
  vodacom:  ['TZ', 'ZA', 'MZ'],
  wave:     ['SN', 'CI', 'ML', 'BF', 'UG'],
};

const SUPPORTED_PROVIDERS = Object.keys(PROVIDER_COUNTRY_MAP);

/**
 * Initialize an AfriLink payment client.
 *
 * @param {object} config
 * @param {'mtn'|'mpesa'|'airtel'|'orange'|'vodacom'|'wave'} config.provider
 * @param {string} config.country - ISO country code (e.g. 'UG', 'KE')
 * @param {string} config.apiKey
 * @param {string} config.apiSecret
 * @param {'sandbox'|'production'} config.environment
 * @returns {object} Provider instance with collect/disburse/balance/verify methods
 */
function init(config = {}) {
  const { provider, country, apiKey, environment = 'sandbox' } = config;

  if (!provider) {
    throw new ValidationError('provider is required', { code: 'MISSING_PROVIDER' });
  }
  if (!SUPPORTED_PROVIDERS.includes(provider.toLowerCase())) {
    throw new ValidationError(
      `Unsupported provider "${provider}". Supported: ${SUPPORTED_PROVIDERS.join(', ')}`,
      { code: 'UNSUPPORTED_PROVIDER' }
    );
  }
  if (!country) {
    throw new ValidationError('country is required', { code: 'MISSING_COUNTRY' });
  }
  const allowed = PROVIDER_COUNTRY_MAP[provider.toLowerCase()];
  if (!allowed.includes(country.toUpperCase())) {
    throw new ValidationError(
      `Provider "${provider}" does not support country "${country}". Supported countries: ${allowed.join(', ')}`,
      { code: 'UNSUPPORTED_COUNTRY', provider }
    );
  }
  if (!apiKey) {
    throw new ValidationError('apiKey is required', { code: 'MISSING_API_KEY', provider });
  }
  if (!['sandbox', 'production'].includes(environment)) {
    throw new ValidationError('environment must be "sandbox" or "production"', { code: 'INVALID_ENVIRONMENT', provider });
  }

  const ProviderClass = require(`../providers/${provider.toLowerCase()}`);
  return new ProviderClass({ ...config, country: country.toUpperCase(), environment });
}

module.exports = { init, PROVIDER_COUNTRY_MAP, SUPPORTED_PROVIDERS };
