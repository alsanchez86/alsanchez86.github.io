export type GAEventMap = {
  contact_form_error: {
    error_reason:
      'api_error' | 'missing_access_key' | 'network_error' | 'timeout';
  };
  contact_form_submit: Record<string, never>;
  view_cv: {
    link_url: string;
  };
};

declare global {
  interface Window {
    gtag?: (...args: Array<unknown>) => void;
    dataLayer?: Array<unknown>;
    __gaInitialized?: boolean;
  }
}
