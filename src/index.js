/**
 * AfriLink OSS — Unified African Payments SDK
 *
 * @module afrilink-oss
 * @version 0.1.0
 * @license MIT
 */

const { init, PROVIDER_COUNTRY_MAP, SUPPORTED_PROVIDERS } = require('./core/client');
const { parseWebhook } = require('./core/webhooks');
const { AfriLinkError, AuthError, NetworkError, ValidationError, ProviderError } = require('./core/errors');

module.exports = {
  init,
  parseWebhook,
  PROVIDER_COUNTRY_MAP,
  SUPPORTED_PROVIDERS,
  errors: { AfriLinkError, AuthError, NetworkError, ValidationError, ProviderError },
};
