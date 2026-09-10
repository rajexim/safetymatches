import { handleInquiryRequest } from './src/quoteApi.js';

function isQuotePath(pathname) {
  return (
    pathname === '/api/quote' ||
    pathname === '/api/quote/' ||
    pathname === '/api/cms/contact' ||
    pathname === '/api/cms/contact/'
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (isQuotePath(url.pathname)) {
      return handleInquiryRequest(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
