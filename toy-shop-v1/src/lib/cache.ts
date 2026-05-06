import { getRedis } from './redis';

const CACHE_TTL = {
  CATEGORIES: 3600, // 1 hour
  PRODUCTS: 1800, // 30 minutes
  DEALS: 1800, // 30 minutes
  BANNERS: 3600, // 1 hour
  TRENDING: 900, // 15 minutes
  COUPONS: 1800, // 30 minutes
  EXPERIENCES: 3600, // 1 hour
};

export interface CacheOptions {
  ttl?: number;
  force?: boolean;
}

/**
 * Get value from cache or execute function and cache result
 */
export async function getCached<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: CacheOptions = {}
): Promise<T> {
  const { ttl = 3600, force = false } = options;
  const redis = getRedis();

  if (!force) {
    try {
      const cached = await redis.get(key);
      if (cached) {
        console.log(`[Cache] HIT: ${key}`);
        return JSON.parse(cached);
      }
    } catch (error) {
      console.warn(`[Cache] Get error for key ${key}:`, (error as Error).message);
      // Fall through to fetcher
    }
  }

  const data = await fetcher();

  // Cache the result
  try {
    await redis.setex(key, ttl, JSON.stringify(data));
    console.log(`[Cache] SET: ${key} (TTL: ${ttl}s)`);
  } catch (error) {
    console.warn(`[Cache] Set error for key ${key}:`, (error as Error).message);
    // If caching fails, still return data
  }

  return data;
}

/**
 * Invalidate cache by key
 */
export async function invalidateCache(key: string): Promise<void> {
  try {
    const redis = getRedis();
    await redis.del(key);
    console.log(`[Cache] INVALIDATED: ${key}`);
  } catch (error) {
    console.warn(`[Cache] Invalidation error for key ${key}:`, (error as Error).message);
  }
}

/**
 * Invalidate multiple cache keys
 */
export async function invalidateCaches(keys: string[]): Promise<void> {
  if (keys.length === 0) return;
  try {
    const redis = getRedis();
    await redis.del(...keys);
    console.log(`[Cache] INVALIDATED: ${keys.length} keys`);
  } catch (error) {
    console.warn(`[Cache] Batch invalidation error:`, (error as Error).message);
  }
}

/**
 * Clear all cache
 */
export async function clearAllCache(): Promise<void> {
  try {
    const redis = getRedis();
    await redis.flushdb();
    console.log('[Cache] CLEARED: All cache');
  } catch (error) {
    console.warn('[Cache] Clear all error:', (error as Error).message);
  }
}

// Cache key builders
export const cacheKeys = {
  categories: () => 'store:categories:list',
  navCategories: () => 'store:nav-categories:list',
  products: (filter?: string) => `store:products:${filter || 'all'}`,
  deals: () => 'store:deals:list',
  banners: () => 'store:banners:list',
  trending: () => 'store:trending:list',
  coupons: () => 'store:coupons:list',
  experiences: () => 'store:experiences:list',
  storefront: () => 'store:storefront:data',
  product: (id: string) => `store:product:${id}`,
  
  // Session cache
  session: (id: string) => `session:${id}`,
  user: (id: string) => `user:${id}`,
};

// TTL constants
export const CACHE_TTLS = CACHE_TTL;
