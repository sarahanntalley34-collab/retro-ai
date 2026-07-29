/**
 * Sentry initialization for RetroAI.
 * Loads DSN from SENTRY_DSN env var or .env file.
 */
export function initSentry() {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  
  try {
    const Sentry = require("@sentry/node");
    Sentry.init({
      dsn,
      environment: process.env.NODE_ENV || "production",
      tracesSampleRate: 0.1,
      integrations: [],
    });
    console.log("Sentry initialized ✅");
  } catch (err) {
    console.warn("Sentry init failed:", err);
  }
}

/**
 * Initialize Sentry for the browser/client side.
 */
export function initBrowserSentry() {
  const dsn = (typeof document !== "undefined" && 
    document.querySelector('meta[name="sentry-dsn"]')?.getAttribute("content")) ||
    undefined;
  if (!dsn) return;
  
  try {
    const Sentry = require("@sentry/react");
    Sentry.init({
      dsn,
      environment: "production",
      tracesSampleRate: 0.1,
      integrations: [],
    });
  } catch {
    // Sentry not available on client
  }
}