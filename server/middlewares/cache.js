import redis from "../config/redis.js";

export const cacheResponse = (keyBuilder, ttlSeconds = 60) => {
  return async (req, res, next) => {
    try {
      const key = keyBuilder(req);

      const cachedData = await redis.get(key);

      if (cachedData) {
        return res.status(200).json(JSON.parse(cachedData));
      }

      const originalJson = res.json.bind(res);

      res.json = async (body) => {
        try {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            await redis.set(key, JSON.stringify(body), "EX", ttlSeconds);
          }
        } catch (error) {
          console.log("Cache set error:", error.message);
        }

        return originalJson(body);
      };

      next();
    } catch (error) {
      console.log("Cache middleware error:", error.message);
      next();
    }
  };
};

export const deleteCache = async (...keys) => {
  try {
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch (error) {
    console.log("Cache delete error:", error.message);
  }
};