import { randomInt } from "node:crypto";

/**
 * In-Memory OTP Store
 * Stores OTPs with email as key and auto-expires after 5 minutes
 * Includes rate limiting to prevent spam
 */

interface OTPEntry {
  otp: string;
  expiresAt: number;
  attempts: number;
  createdAt: number;
  purpose: string;
}

interface VerifiedEmailEntry {
  expiresAt: number;
}

interface RateLimitEntry {
  lastAttempt: number;
  attempts: number;
}

const otpStore = new Map<string, OTPEntry>();
const rateLimitStore = new Map<string, RateLimitEntry>();
const verifiedEmailStore = new Map<string, VerifiedEmailEntry>();

const OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_OTP_REQUESTS = 3; // Max OTP requests per minute
const MAX_VERIFICATION_ATTEMPTS = 5; // Max verification attempts per OTP

/**
 * Generate a random 4-digit OTP
 */
export const generateOTP = (): string => {
  return randomInt(1000, 10000).toString();
};

/**
 * Store OTP with expiration
 */
export const storeOTP = (
  email: string,
  otp: string,
  purpose = "contact"
): boolean => {
  const normalizedEmail = email.toLowerCase().trim();
  const key = `${purpose}:${normalizedEmail}`;

  // Check rate limiting
  const rateLimitEntry = rateLimitStore.get(normalizedEmail);
  const now = Date.now();

  if (rateLimitEntry) {
    const timeSinceLastAttempt = now - rateLimitEntry.lastAttempt;

    if (timeSinceLastAttempt < RATE_LIMIT_WINDOW) {
      if (rateLimitEntry.attempts >= MAX_OTP_REQUESTS) {
        return false; // Rate limited
      }
      rateLimitEntry.attempts += 1;
    } else {
      // Reset rate limit
      rateLimitEntry.lastAttempt = now;
      rateLimitEntry.attempts = 1;
    }
  } else {
    rateLimitStore.set(normalizedEmail, {
      lastAttempt: now,
      attempts: 1,
    });
  }

  // Store OTP
  otpStore.set(key, {
    otp,
    expiresAt: now + OTP_EXPIRY_TIME,
    attempts: 0,
    createdAt: now,
    purpose,
  });
  verifiedEmailStore.delete(key);

  return true;
};

/**
 * Verify OTP
 */
export const verifyOTP = (
  email: string,
  otp: string,
  purpose = "contact"
): boolean => {
  const normalizedEmail = email.toLowerCase().trim();
  const key = `${purpose}:${normalizedEmail}`;
  const entry = otpStore.get(key);

  if (!entry) {
    return false; // OTP not found
  }

  // Check expiration
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(key);
    return false; // OTP expired
  }

  // Check max attempts
  if (entry.attempts >= MAX_VERIFICATION_ATTEMPTS) {
    otpStore.delete(key);
    return false; // Max attempts exceeded
  }

  // Verify OTP
  if (entry.otp === otp) {
    otpStore.delete(key);
    verifiedEmailStore.set(key, { expiresAt: Date.now() + OTP_EXPIRY_TIME });
    return true;
  }

  // Increment attempts
  entry.attempts += 1;
  return false;
};

export const consumeVerifiedEmail = (
  email: string,
  purpose: string
): boolean => {
  const key = `${purpose}:${email.toLowerCase().trim()}`;
  const entry = verifiedEmailStore.get(key);

  if (!entry || Date.now() > entry.expiresAt) {
    verifiedEmailStore.delete(key);
    return false;
  }

  verifiedEmailStore.delete(key);
  return true;
};

/**
 * Check if OTP is valid (without consuming it)
 */
export const isOTPValid = (email: string, purpose = "contact"): boolean => {
  const key = `${purpose}:${email.toLowerCase().trim()}`;
  const entry = otpStore.get(key);

  if (!entry) {
    return false;
  }

  if (Date.now() > entry.expiresAt) {
    otpStore.delete(key);
    return false;
  }

  return true;
};

/**
 * Get remaining time for OTP (in seconds)
 */
export const getOTPRemainingTime = (
  email: string,
  purpose = "contact"
): number => {
  const key = `${purpose}:${email.toLowerCase().trim()}`;
  const entry = otpStore.get(key);

  if (!entry) {
    return 0;
  }

  const remaining = entry.expiresAt - Date.now();
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
};

/**
 * Check if email is rate limited for sending OTP
 */
export const isRateLimited = (email: string): boolean => {
  const normalizedEmail = email.toLowerCase().trim();
  const rateLimitEntry = rateLimitStore.get(normalizedEmail);
  const now = Date.now();

  if (!rateLimitEntry) {
    return false;
  }

  const timeSinceLastAttempt = now - rateLimitEntry.lastAttempt;

  if (timeSinceLastAttempt < RATE_LIMIT_WINDOW) {
    return rateLimitEntry.attempts >= MAX_OTP_REQUESTS;
  }

  return false;
};

/**
 * Get rate limit info for debugging
 */
export const getRateLimitInfo = (email: string) => {
  const normalizedEmail = email.toLowerCase().trim();
  const rateLimitEntry = rateLimitStore.get(normalizedEmail);

  if (!rateLimitEntry) {
    return null;
  }

  const now = Date.now();
  const timeSinceLastAttempt = now - rateLimitEntry.lastAttempt;
  const isLimited = isRateLimited(normalizedEmail);

  return {
    attempts: rateLimitEntry.attempts,
    isLimited,
    resetIn: Math.ceil((RATE_LIMIT_WINDOW - timeSinceLastAttempt) / 1000),
  };
};

/**
 * Clean up expired OTPs and rate limits (Call periodically)
 */
export const cleanupExpiredOTPs = () => {
  const now = Date.now();

  // Clean expired OTPs
  for (const [email, entry] of otpStore.entries()) {
    if (now > entry.expiresAt) {
      otpStore.delete(email);
    }
  }

  for (const [email, entry] of verifiedEmailStore.entries()) {
    if (now > entry.expiresAt) {
      verifiedEmailStore.delete(email);
    }
  }

  // Clean expired rate limits
  for (const [email, entry] of rateLimitStore.entries()) {
    if (now - entry.lastAttempt > RATE_LIMIT_WINDOW * 2) {
      rateLimitStore.delete(email);
    }
  }
};

export default {
  generateOTP,
  storeOTP,
  verifyOTP,
  consumeVerifiedEmail,
  isOTPValid,
  getOTPRemainingTime,
  isRateLimited,
  getRateLimitInfo,
  cleanupExpiredOTPs,
};
