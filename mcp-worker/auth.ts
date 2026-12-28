import { createRemoteJWKSet, jwtVerify } from 'jose';

export interface AuthEnv {
  MCP_AUTH_REQUIRED?: string;
  MCP_RESOURCE?: string;
  SUPABASE_AUTH_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  MCP_TURNSTILE_SITE_KEY?: string;
  MCP_USAGE?: D1Database;
  MCP_SIGN_IN_LIMIT?: RateLimit;
}

export interface AuthConfig {
  resource: URL;
  issuer: string;
  publicKey: string;
  turnstile?: string;
  usage: D1Database;
  signInLimit: RateLimit;
}

function isLoopback(url: URL) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
}

export function authConfig(env: AuthEnv): AuthConfig | null {
  if (env.MCP_AUTH_REQUIRED === undefined || env.MCP_AUTH_REQUIRED === 'false') return null;
  if (env.MCP_AUTH_REQUIRED !== 'true') throw new Error('Invalid MCP authentication setting');
  if (!env.MCP_RESOURCE || !env.SUPABASE_AUTH_URL || !env.SUPABASE_PUBLISHABLE_KEY ||
      !env.MCP_USAGE || !env.MCP_SIGN_IN_LIMIT) throw new Error('MCP authentication is not configured');
  const resource = new URL(env.MCP_RESOURCE);
  const issuer = new URL(env.SUPABASE_AUTH_URL);
  for (const url of [resource, issuer]) {
    const allowed = url.protocol === 'https:' || (url.protocol === 'http:' && isLoopback(url));
    if (!allowed || url.username || url.password || url.search || url.hash) throw new Error('Invalid auth URL');
  }
  if (resource.pathname !== '/' || issuer.pathname.replace(/\/$/, '') !== '/auth/v1') throw new Error('Invalid auth path');
  return {
    resource,
    issuer: issuer.href.replace(/\/$/, ''),
    publicKey: env.SUPABASE_PUBLISHABLE_KEY,
    turnstile: env.MCP_TURNSTILE_SITE_KEY,
    usage: env.MCP_USAGE,
    signInLimit: env.MCP_SIGN_IN_LIMIT,
  };
}

const jwks = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

async function verifiedSubject(config: AuthConfig, token: string, browser: boolean) {
  let keySet = jwks.get(config.issuer);
  if (!keySet) {
    keySet = createRemoteJWKSet(new URL(`${config.issuer}/.well-known/jwks.json`));
    jwks.set(config.issuer, keySet);
  }
  try {
    const { payload } = await jwtVerify(token, keySet, {
      issuer: config.issuer,
      audience: browser ? 'authenticated' : config.resource.href,
      requiredClaims: ['sub', 'exp'],
    });
    const oauth = typeof payload.client_id === 'string' && payload.client_id.length > 0;
    if ((browser ? oauth : !oauth) || payload.role !== 'authenticated' || !payload.sub ||
        !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(payload.sub)) return null;
    return payload.sub;
  } catch {
    return null;
  }
}

export function accountFromRequest(config: AuthConfig, request: Request) {
  const match = /^Bearer ([a-z\d_.-]+)$/i.exec(request.headers.get('Authorization') ?? '');
  return match ? verifiedSubject(config, match[1], false) : Promise.resolve(null);
}

export function browserAccount(config: AuthConfig, token: string) {
  return verifiedSubject(config, token, true);
}

const metadataPath = '/.well-known/oauth-protected-resource';

export function resourceMetadata(config: AuthConfig) {
  return Response.json({
    resource: config.resource.href,
    resource_name: 'Trace Logos MCP',
    authorization_servers: [config.issuer],
    bearer_methods_supported: ['header'],
    scopes_supported: ['openid'],
  });
}

export function isResourceMetadata(path: string) {
  return path === metadataPath || path === `${metadataPath}/mcp`;
}

export function authChallenge(config: AuthConfig) {
  const metadata = new URL(metadataPath, config.resource);
  return new Response('Sign in to Trace Logos MCP.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Bearer resource_metadata="${metadata.href}"`,
      'Cache-Control': 'no-store',
    },
  });
}
