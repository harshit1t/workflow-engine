export interface RedisConfig {
  host: string;
  port: number;
}

export class RedisClient {
  constructor(private config: RedisConfig) {}

  async connect(): Promise<void> {
    console.log(`Redis client connecting to ${this.config.host}:${this.config.port}`);
  }

  async disconnect(): Promise<void> {
    console.log("Redis client disconnecting");
  }

  async acquireLock(key: string, ttlSeconds: number): Promise<boolean> {
    console.log(`Acquiring lock for key: ${key} with TTL: ${ttlSeconds}s`);
    return true;
  }

  async releaseLock(key: string): Promise<void> {
    console.log(`Releasing lock for key: ${key}`);
  }
}
