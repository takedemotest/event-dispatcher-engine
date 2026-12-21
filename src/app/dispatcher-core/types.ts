export type DeliveryStatus = 'dlq'| 'delivered' ;

export interface TokenBucketConfig{
    capacity?: number;
    refillPerSec?: number;
}

export interface ConsumeResult{
    allowed: boolean;
    waitMs?: number;
}

export interface DispatchJob<TPayload = unknown>{
    id: string;
    tenantId?: string;
    idempotencyKey?: string;
    endpoint?: string;
    key?: string;
    headers?: Record<string, string>;
    payload: TPayload;
}

export interface HandlerResponse{
    status: DeliveryStatus;
    retryAfterMs?: number;
}

export interface dispatchResult{
    id: string;
    status: DeliveryStatus;
    attempts: number;
}

export interface DeadLetterEnty<TPayload = unknown>{
    id: string;
    tenantId?: string;
    bucketKey: string;
    payload: TPayload;
    error: string;
    lastStatus?: number;
}

export interface DispatcherReport{
    statusCounts: Record<string, number>;
    deadLetters:Record<string, DeadLetterEnty[]>;
}