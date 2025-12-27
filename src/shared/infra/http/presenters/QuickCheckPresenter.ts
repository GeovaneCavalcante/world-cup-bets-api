/**
 * Quick Check Presenter - HTTP response format
 * Used for GET /healthcheck/live endpoint
 * Simple liveness check
 */
export interface QuickCheckPresenter {
  status: 'ok' | 'error';
  timestamp: string;
}
