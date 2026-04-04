/**
 * Lightweight production logger.
 *
 * In production environments (e.g. Vercel) log output is captured by the
 * platform and sent to its observability tooling, so we write structured
 * JSON lines to stdout/stderr.  In development we keep the familiar
 * human-readable console output.
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  [key: string]: unknown;
}

const isProduction = process.env.NODE_ENV === "production";

function write(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...meta,
  };

  if (isProduction) {
    const output = JSON.stringify(entry);
    if (level === "error" || level === "warn") {
      process.stderr.write(output + "\n");
    } else {
      process.stdout.write(output + "\n");
    }
  } else {
    const prefix = `[${entry.timestamp}] [${level.toUpperCase()}]`;
    if (level === "error") {
      if (meta) console.error(prefix, message, meta);
      else console.error(prefix, message);
    } else if (level === "warn") {
      if (meta) console.warn(prefix, message, meta);
      else console.warn(prefix, message);
    } else {
      if (meta) console.log(prefix, message, meta);
      else console.log(prefix, message);
    }
  }
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => write("debug", message, meta),
  info: (message: string, meta?: Record<string, unknown>) => write("info", message, meta),
  warn: (message: string, meta?: Record<string, unknown>) => write("warn", message, meta),
  error: (message: string, meta?: Record<string, unknown>) => write("error", message, meta),
};

export default logger;
