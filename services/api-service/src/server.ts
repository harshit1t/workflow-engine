import fastify from "fastify";
import { config } from "./config";
import { createLogger } from "@flowforge/logger";
import { AppError } from "@flowforge/common";

const log = createLogger("api-service");

const server = fastify({
  logger: log,
  disableRequestLogging: config.NODE_ENV === "production",
});

// Global Error Handler
server.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      success: false,
      message: error.message,
      errorCode: error.errorCode,
    });
  }

  // Fastify validation errors
  if (error.validation) {
    return reply.status(400).send({
      success: false,
      message: error.message,
      errorCode: "VALIDATION_ERROR",
    });
  }

  request.log.error(error, "Unhandled server error");

  return reply.status(500).send({
    success: false,
    message: "Internal Server Error",
    errorCode: "INTERNAL_SERVER_ERROR",
  });
});

// Health check endpoint
server.get("/health", async () => {
  return { status: "ok", service: "api-service", timestamp: new Date().toISOString() };
});

// Start Server
const start = async () => {
  try {
    await server.listen({ port: config.PORT, host: config.HOST });
    log.info(`🚀 API Service running at http://${config.HOST}:${config.PORT}`);
  } catch (err) {
    log.error(err, "Failed to start API Service");
    process.exit(1);
  }
};

if (require.main === module) {
  start();
}

export { server };
