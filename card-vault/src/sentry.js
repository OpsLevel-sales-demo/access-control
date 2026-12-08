import * as Sentry from '@sentry/react';

export const RELEASE = 'card-vault@1.0.0';

export function initSentry() {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    release: RELEASE,
    environment: import.meta.env.VITE_SENTRY_ENVIRONMENT || 'development',
  });
}
