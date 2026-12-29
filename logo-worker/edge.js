import puppeteer from '@cloudflare/puppeteer';
import worker from './worker.js';
import { renderPage } from './browser.js';

export default {
  fetch(request, env, ctx) {
    return worker.fetch(request, env, (...args) => renderPage(() => puppeteer.launch(env.BROWSER), ...args),ctx);
  }
};
