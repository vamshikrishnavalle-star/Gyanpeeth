import { Redis } from '@upstash/redis';

let cachedClient: Redis | null | undefined;

/**
 * Lazily initializes an Upstash Redis client from environment variables.
 * Returns null when Redis credentials are not configured so local dev still works.
 */
export function getRedis(): Redis | null {
  if (cachedClient !== undefined) {
    return cachedClient;
  }
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    cachedClient = null;
    return null;
  }
  cachedClient = Redis.fromEnv();
  return cachedClient;
}

export interface CacheResult<T> {
  data: T;
  cacheHit: boolean;
}

/**
 * Cache-aside helper: reads from Upstash Redis first, falls back to fetcher on miss,
 * and populates Redis with the specified TTL.
 */
export async function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<CacheResult<T>> {
  const redis = getRedis();
  if (redis) {
    try {
      const hit = await redis.get<T>(key);
      if (hit !== null && hit !== undefined) {
        return { data: hit, cacheHit: true };
      }
    } catch (err) {
      console.warn(`Redis GET failed for ${key}:`, err);
    }
  }

  const data = await fetcher();

  if (redis) {
    try {
      await redis.set(key, data, { ex: ttlSeconds });
    } catch (err) {
      console.warn(`Redis SET failed for ${key}:`, err);
    }
  }

  return { data, cacheHit: false };
}

/**
 * Invalidates one or more Redis cache keys.
 */
export async function invalidateCache(...keys: string[]): Promise<void> {
  const redis = getRedis();
  if (!redis || keys.length === 0) return;
  try {
    await redis.del(...keys);
  } catch (err) {
    console.warn('Redis DEL failed:', err);
  }
}
