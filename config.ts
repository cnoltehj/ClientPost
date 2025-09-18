export const config = {
  port: Number(process.env.PORT ?? 3000),
  logLevel: process.env.LOG_LEVEL ?? "info",
  redisUrl: process.env.REDIS_URL || null,
  dbPath: process.env.DB_PATH || null,
  rootDir: process.env.ROOT_DIR || "/",
  defaultPageSize: Number(process.env.PAGE_SIZE ?? 200),
};
