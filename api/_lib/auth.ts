import { createRemoteJWKSet, jwtVerify } from 'jose';

const FIREBASE_JWKS = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
);

const DEFAULT_PROJECT_ID = 'gyanpeeth-9108f';

/**
 * Verifies a Firebase ID token from the Authorization: Bearer <token> header
 * and returns the authenticated user's UID, or null if invalid/missing.
 */
export async function verifyFirebaseBearer(authHeader?: string | string[]): Promise<string | null> {
  if (!authHeader || typeof authHeader !== 'string') return null;
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;

  const token = match[1];
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;

  try {
    const { payload } = await jwtVerify(token, FIREBASE_JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });
    return typeof payload.sub === 'string' && payload.sub.length > 0 ? payload.sub : null;
  } catch (err) {
    console.warn('Firebase token verification failed:', err);
    return null;
  }
}

/**
 * Verifies CRON_SECRET for scheduled/CI-CD sync endpoints.
 */
export function verifyCronSecret(authHeader?: string | string[], querySecret?: string | string[]): boolean {
  const expected = process.env.CRON_SECRET;
  if (!expected) return false;
  if (typeof authHeader === 'string' && authHeader === `Bearer ${expected}`) return true;
  if (typeof querySecret === 'string' && querySecret === expected) return true;
  return false;
}
