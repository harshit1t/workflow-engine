import dotenv from "dotenv";
import { createLogger } from "@flowforge/logger";
import { prisma } from "@flowforge/database";
import { KafkaClient } from "@flowforge/kafka";
import { RedisClient } from "@flowforge/redis";

dotenv.config();

const log = createLogger("scheduler-service");

const kafkaBrokers = (process.env.KAFKA_BROKERS || "localhost:9092").split(",");
const redisHost = process.env.REDIS_HOST || "localhost";
const redisPort = parseInt(process.env.REDIS_PORT || "6379", 10);

const kafka = new KafkaClient({ brokers: kafkaBrokers, clientId: "flowforge-scheduler" });
const redis = new RedisClient({ host: redisHost, port: redisPort });

async function start() {
  log.info("Starting FlowForge Scheduler Service...");

  try {
    // Connect to database
    await prisma.$connect();
    log.info("✅ Database client connected successfully");

    // Connect to Kafka
    await kafka.connect();
    log.info("✅ Kafka client initialized");

    // Connect to Redis
    await redis.connect();
    log.info("✅ Redis client initialized");

    log.info("🚀 Scheduler Service is running and checking cron schedules.");
  } catch (error) {
    log.error(error, "Failed to start Scheduler Service");
    process.exit(1);
  }
}

// Graceful shutdown
const shutdown = async () => {
  log.info("Shutting down Scheduler Service gracefully...");
  try {
    await kafka.disconnect();
    await redis.disconnect();
    await prisma.$disconnect();
    log.info("Goodbye!");
    process.exit(0);
  } catch (err) {
    log.error(err, "Error during shutdown");
    process.exit(1);
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

start();
