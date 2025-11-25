/* eslint-disable @typescript-eslint/no-explicit-any */
const isLogEnabled = import.meta.env.VITE_LOG === "true";

export const logger = {
  log: (...args: any[]) => {
    if (isLogEnabled) {
      console.log("%c[LOG]", "color: #00b894; font-weight: bold;", ...args);
    }
  },
  warn: (...args: any[]) => {
    if (isLogEnabled) {
      console.warn("%c[WARN]", "color: #f1c40f; font-weight: bold;", ...args);
    }
  },
  error: (...args: any[]) => {
    if (isLogEnabled) {
      console.error("%c[ERROR]", "color: #e74c3c; font-weight: bold;", ...args);
    }
  },
};
