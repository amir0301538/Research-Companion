export type AppKind = 'gateway' | 'academic' | 'analytics' | 'recommendation' | 'user';
export function validateConfig(env: Record<string, unknown>, app: AppKind): Record<string, unknown> {
  const config = { ...env };
  const string = (key: string, fallback: string) => { const v = String(config[key] ?? fallback).trim(); if (!v) throw new Error(`${key} must not be empty`); config[key] = v; return v; };
  const num = (key: string, fallback: number, min: number, max: number) => { const v = Number(config[key] ?? fallback); if (!Number.isInteger(v) || v < min || v > max) throw new Error(`${key} must be an integer between ${min} and ${max}`); config[key] = v; return v; };
  string('NODE_ENV', 'development'); string('API_GATEWAY_HOST', '127.0.0.1'); num('API_GATEWAY_PORT', 3000, 1, 65535); string('API_PREFIX', 'api/v1');
  if (app === 'gateway') {
    if (config.SCHOLAR_PROFILE_IMAGES_DIR !== undefined) {
      config.SCHOLAR_PROFILE_IMAGES_DIR = String(config.SCHOLAR_PROFILE_IMAGES_DIR).trim();
    }
    const origins = string('FRONTEND_ORIGIN', 'http://localhost:5173,http://127.0.0.1:5173').split(',').map(origin => origin.trim());
    for (const origin of origins) {
      let url: URL;
      try { url = new URL(origin); } catch { throw new Error('FRONTEND_ORIGIN must contain explicit HTTP or HTTPS origins'); }
      if (origin.includes('*') || !['http:', 'https:'].includes(url.protocol) || url.origin !== origin) {
        throw new Error('FRONTEND_ORIGIN must contain explicit HTTP or HTTPS origins without paths or wildcards');
      }
    }
    config.FRONTEND_ORIGINS = [...new Set(origins)];
  }
  string('USER_SERVICE_HOST', '127.0.0.1'); num('USER_SERVICE_PORT', 4004, 1, 65535); num('BCRYPT_ROUNDS', 12, 10, 15); num('JWT_EXPIRES_SECONDS', 900, 60, 3600); string('RECOMMENDATION_SERVICE_HOST', '127.0.0.1'); num('RECOMMENDATION_SERVICE_PORT', 4003, 1, 65535); string('ANALYTICS_SERVICE_HOST', '127.0.0.1'); num('ANALYTICS_SERVICE_PORT', 4002, 1, 65535); string('ACADEMIC_SERVICE_HOST', '127.0.0.1'); num('ACADEMIC_SERVICE_PORT', 4001, 1, 65535); num('MICROSERVICE_TIMEOUT_MS', 5000, 100, 120000);
  const mode = string('DATA_MODE', 'mock'); if (!['mock', 'oracle'].includes(mode)) throw new Error('DATA_MODE must be mock or oracle');
  const min = num('ORACLE_POOL_MIN', 1, 0, 100); const max = num('ORACLE_POOL_MAX', 4, 1, 100); num('ORACLE_POOL_INCREMENT', 1, 1, 100); if (min > max) throw new Error('ORACLE_POOL_MIN must not exceed ORACLE_POOL_MAX');
  if (app === 'user' && mode === 'mock') { if (!['development','test'].includes(String(config.NODE_ENV))) throw new Error('In-memory user repository is forbidden outside development and test'); const secret=string('JWT_SECRET', ''); if (secret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters'); }
  if (app === 'user' && mode === 'oracle') { const secret=string('JWT_SECRET',''); if (secret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters'); }
  if (app !== 'gateway' && mode === 'oracle') {
    string('ORACLE_USER', '');
    string('ORACLE_CONNECT_STRING', '');
    if (typeof config.ORACLE_PASSWORD !== 'string' || config.ORACLE_PASSWORD.length === 0) {
      throw new Error('ORACLE_PASSWORD must not be empty');
    }
  }
  if (config.ORACLE_CONNECT_STRING && /@/.test(String(config.ORACLE_CONNECT_STRING))) throw new Error('ORACLE_CONNECT_STRING must not contain credentials');
  return config;
}
