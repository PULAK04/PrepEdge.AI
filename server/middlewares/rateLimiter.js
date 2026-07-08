import redis from "../config/redis.js";

export const redisRateLimiter = ({
  keyPrefix = "rate-limit",
  windowSeconds = 60,
  maxRequests = 10,
}) => {
  return async (req, res, next) => {
    try {
      const identifier = req.userId || req.ip;
      const key = `${keyPrefix}:${identifier}`;

      const requests = await redis.incr(key);

      if (requests === 1) {
        await redis.expire(key, windowSeconds);
      }

      const ttl = await redis.ttl(key);

      res.set("X-RateLimit-Limit", maxRequests);
      res.set("X-RateLimit-Remaining", Math.max(maxRequests - requests, 0));
      res.set("X-RateLimit-Reset", ttl);

      if (requests > maxRequests) {
        return res.status(429).json({
          message: `Too many requests. Try again after ${ttl} seconds.`,
        });
      }

      next();
    } catch (error) {
      console.log("Rate limiter error:", error.message);

      // fail open: if Redis fails, do not break app
      next();
    }
  };
};