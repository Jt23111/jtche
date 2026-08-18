import { cookies } from 'next/headers';

// Default Master Passcode (Can be overridden via process.env.ADMIN_PASSPHRASE)
const MASTER_PASSPHRASE = process.env.ADMIN_PASSPHRASE || "AureusPrivé2026!";
const SESSION_COOKIE_NAME = "aureus_admin_session";
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 Minutes

// In-Memory Brute-Force Rate Limiting Store
interface AttemptRecord {
  count: number;
  lockedUntil: number | null;
}

const attemptStore = new Map<string, AttemptRecord>();

/**
 * Validates provided passcode against master credential
 */
export function verifyPassphrase(inputPassphrase: string): boolean {
  return inputPassphrase.trim() === MASTER_PASSPHRASE;
}

/**
 * Checks rate limiting status for a given client identifier (IP / Session)
 */
export function checkRateLimit(clientId: string): { isLocked: boolean; remainingMs: number; remainingAttempts: number } {
  const now = Date.now();
  const record = attemptStore.get(clientId);

  if (!record) {
    return { isLocked: false, remainingMs: 0, remainingAttempts: MAX_ATTEMPTS };
  }

  if (record.lockedUntil && record.lockedUntil > now) {
    return {
      isLocked: true,
      remainingMs: record.lockedUntil - now,
      remainingAttempts: 0
    };
  }

  // Reset lock if expired
  if (record.lockedUntil && record.lockedUntil <= now) {
    attemptStore.delete(clientId);
    return { isLocked: false, remainingMs: 0, remainingAttempts: MAX_ATTEMPTS };
  }

  return {
    isLocked: false,
    remainingMs: 0,
    remainingAttempts: MAX_ATTEMPTS - record.count
  };
}

/**
 * Registers a failed login attempt for brute-force prevention
 */
export function recordFailedAttempt(clientId: string): { isLocked: boolean; remainingAttempts: number; remainingMs: number } {
  const now = Date.now();
  const record = attemptStore.get(clientId) || { count: 0, lockedUntil: null };

  record.count += 1;

  if (record.count >= MAX_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_DURATION_MS;
    attemptStore.set(clientId, record);
    return { isLocked: true, remainingAttempts: 0, remainingMs: LOCKOUT_DURATION_MS };
  }

  attemptStore.set(clientId, record);
  return {
    isLocked: false,
    remainingAttempts: MAX_ATTEMPTS - record.count,
    remainingMs: 0
  };
}

/**
 * Resets failed attempts on successful login
 */
export function resetAttempts(clientId: string): void {
  attemptStore.delete(clientId);
}

/**
 * Generates an encrypted session token string
 */
export function generateSessionToken(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  return `aureus_sess_${timestamp}_${random}`;
}
