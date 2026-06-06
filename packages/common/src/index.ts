import { z } from "zod";

// --- Enums ---
export enum WorkflowExecutionStatus {
  CREATED = "CREATED",
  RUNNING = "RUNNING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED",
}

export enum WorkflowStepStatus {
  CREATED = "CREATED",
  RUNNING = "RUNNING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

export enum StepType {
  HTTP = "HTTP",
  FUNCTION = "FUNCTION",
  DELAY = "DELAY",
}

// --- Step Configuration Schemas ---
export const HttpStepConfigSchema = z.object({
  url: z.string().url(),
  method: z.enum(["GET", "POST", "PUT", "DELETE", "PATCH"]).default("POST"),
  headers: z.record(z.string(), z.string()).optional(),
  body: z.any().optional(),
  timeoutMs: z.number().int().positive().optional(),
});

export const FunctionStepConfigSchema = z.object({
  functionName: z.string().min(1),
  payload: z.any().optional(),
});

export const DelayStepConfigSchema = z.object({
  durationSeconds: z.number().int().nonnegative(),
});

// --- Base Step Schema ---
export const WorkflowStepSchema = z.object({
  name: z.string().min(1, "Step name is required"),
  type: z.enum([StepType.HTTP, StepType.FUNCTION, StepType.DELAY]),
  config: z.record(z.string(), z.any()).optional(),
  retryPolicy: z
    .object({
      maxAttempts: z.number().int().min(1).default(3),
      backoff: z.enum(["linear", "exponential"]).default("exponential"),
      initialIntervalSeconds: z.number().int().min(1).default(5),
    })
    .optional(),
});

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;

// --- Workflow Definition Schema ---
export const CreateWorkflowSchema = z.object({
  name: z.string().min(1, "Workflow name is required"),
  description: z.string().default(""),
  steps: z
    .array(WorkflowStepSchema)
    .min(1, "Workflow must contain at least one step"),
});

export type CreateWorkflowDto = z.infer<typeof CreateWorkflowSchema>;

// --- Custom Error Classes ---
export class AppError extends Error {
  public readonly success = false;
  constructor(
    public readonly message: string,
    public readonly errorCode: string,
    public readonly statusCode: number = 500,
    public readonly details: any = null
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details: any = null) {
    super(message, "VALIDATION_ERROR", 400, details);
  }
}

export class DatabaseError extends AppError {
  constructor(message: string, details: any = null) {
    super(message, "DATABASE_ERROR", 500, details);
  }
}

export class WorkflowError extends AppError {
  constructor(message: string, statusCode: number = 400, details: any = null) {
    super(message, "WORKFLOW_ERROR", statusCode, details);
  }
}

export class KafkaError extends AppError {
  constructor(message: string, details: any = null) {
    super(message, "KAFKA_ERROR", 500, details);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, "NOT_FOUND", 404);
  }
}
