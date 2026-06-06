# Dockerfile for scheduler-service
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package locks and configs
COPY package*.json tsconfig.json ./

# Copy packages configuration
COPY packages/common/package*.json packages/common/tsconfig.json ./packages/common/
COPY packages/logger/package*.json packages/logger/tsconfig.json ./packages/logger/
COPY packages/database/package*.json packages/database/tsconfig.json ./packages/database/
COPY packages/kafka/package*.json packages/kafka/tsconfig.json ./packages/kafka/
COPY packages/redis/package*.json packages/redis/tsconfig.json ./packages/redis/

# Copy service configuration
COPY services/scheduler-service/package*.json services/scheduler-service/tsconfig.json ./services/scheduler-service/

# Install dependencies for workspace
RUN npm ci

# Copy sources
COPY packages/common/src ./packages/common/src
COPY packages/logger/src ./packages/logger/src
COPY packages/database/src ./packages/database/src
COPY packages/database/prisma ./packages/database/prisma
COPY packages/kafka/src ./packages/kafka/src
COPY packages/redis/src ./packages/redis/src
COPY services/scheduler-service/src ./services/scheduler-service/src

# Generate prisma client
RUN npm run prisma:generate --workspace=@flowforge/database

# Build packages and service
RUN npm run build --workspace=@flowforge/common
RUN npm run build --workspace=@flowforge/logger
RUN npm run build --workspace=@flowforge/database
RUN npm run build --workspace=@flowforge/kafka
RUN npm run build --workspace=@flowforge/redis
RUN npm run build --workspace=@flowforge/scheduler-service

# Production runner image
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

COPY package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/packages ./packages
COPY --from=builder /usr/src/app/services/scheduler-service/dist ./services/scheduler-service/dist
COPY --from=builder /usr/src/app/services/scheduler-service/package.json ./services/scheduler-service/package.json

ENV NODE_ENV=production
CMD ["npm", "start", "--workspace=@flowforge/scheduler-service"]
