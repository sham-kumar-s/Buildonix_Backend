import { createApp } from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { logger } from "./utils/logger";

async function bootstrap() {
  await connectDB();
  const app = createApp();
  app.listen(env.PORT, () => logger.info(`API running on http://localhost:${env.PORT}${env.API_PREFIX}`));
}

bootstrap().catch((err) => {
  logger.error({ err }, "Failed to start server");
  process.exit(1);
});