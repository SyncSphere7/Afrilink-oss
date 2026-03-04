/**
 * AfriLink OSS — Custom Error Classes
 * All errors include: message, code, provider, statusCode, raw
 */

class AfriLinkError extends Error {
  constructor(message, { code = 'AFRILINK_ERROR', provider = null, statusCode = 500, raw = null } = {}) {
    super(message);
    this.name = 'AfriLinkError';
    this.code = code;
    this.provider = provider;
    this.statusCode = statusCode;
    this.raw = raw;
  }
}

class AuthError extends AfriLinkError {
  constructor(message, options = {}) {
    super(message, { code: 'AUTH_ERROR', statusCode: 401, ...options });
    this.name = 'AuthError';
  }
}

class NetworkError extends AfriLinkError {
  constructor(message, options = {}) {
    super(message, { code: 'NETWORK_ERROR', statusCode: 503, ...options });
    this.name = 'NetworkError';
  }
}

class ValidationError extends AfriLinkError {
  constructor(message, options = {}) {
    super(message, { code: 'VALIDATION_ERROR', statusCode: 400, ...options });
    this.name = 'ValidationError';
  }
}

class ProviderError extends AfriLinkError {
  constructor(message, options = {}) {
    super(message, { code: 'PROVIDER_ERROR', statusCode: 502, ...options });
    this.name = 'ProviderError';
  }
}

module.exports = { AfriLinkError, AuthError, NetworkError, ValidationError, ProviderError };
