/* Auto-select only from the English landing page; explicit choices always win. */
(function () {
  'use strict';
  const allowed = ['en', 'fr', 'pt-BR', 'es'];
  const body = document.body;
  if (!body) return;
  const locale = body.dataset.locale;
  const base = (body.dataset.siteBase || '').replace(/\/$/, '');
  const key = 'ludigeeks-language';
  const params = new URLSearchParams(location.search);
  const explicit = params.get('lang');
  const get = () => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const set = value => { try { localStorage.setItem(key, value); } catch (_) {} };
  if (allowed.includes(explicit)) { set(explicit); return; }
  // Do not redirect shared workshop URLs or directly opened localized pages.
  if (body.dataset.pageKey !== 'README.md' || locale !== 'en' ||
      (location.pathname !== base + '/' && location.pathname !== base)) return;
  const preferred = get();
  if (preferred === 'en') return;
  let target = allowed.includes(preferred) ? preferred : null;
  if (!target) {
    for (const raw of navigator.languages || [navigator.language || 'en']) {
      const language = String(raw).toLowerCase().split('-')[0];
      if (language === 'fr') { target = 'fr'; break; }
      if (language === 'es') { target = 'es'; break; }
      if (language === 'pt') { target = 'pt-BR'; break; }
      if (language === 'en') { target = 'en'; break; }
    }
  }
  if (target && target !== 'en') location.replace(base + '/' + target + '/' + location.hash);
})();
