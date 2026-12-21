export type GAEventMap = {
  view_cv: {
    link_url: string;
    locale: string;
  };
};

declare global {
  interface Window {
    gtag?: (...args: Array<unknown>) => void;
    dataLayer?: Array<unknown>;
    __gaInitialized?: boolean;
  }
}
