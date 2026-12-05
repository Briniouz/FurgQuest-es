'use strict';
/* Chave PT/EN (bandeiras do Brasil e dos EUA) ao lado da chave de dia e noite.
   Só aparece nas áreas de Inglês e Programação; as outras áreas continuam em português. */
(() => {
 const KEY = 'furg-area-lang';
 const BR = '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#1f9d48"/><path d="M14 2.6 25.4 10 14 17.4 2.6 10z" fill="#f7d43a"/><circle cx="14" cy="10" r="4.3" fill="#203f96"/><path d="M9.9 9.1c2.7-.9 5.6-.6 8.2.8" stroke="#fff" stroke-width=".9" fill="none"/></svg>';
 const US = '<svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#fff"/><path fill="#c8102e" d="M0 0h28v1.54H0zM0 3.08h28v1.54H0zM0 6.15h28v1.54H0zM0 9.23h28v1.54H0zM0 12.31h28v1.54H0zM0 15.38h28v1.54H0zM0 18.46h28V20H0z"/><rect width="12.5" height="10.77" fill="#1f3a8a"/><g fill="#fff"><circle cx="2.2" cy="2" r=".6"/><circle cx="5.2" cy="2" r=".6"/><circle cx="8.2" cy="2" r=".6"/><circle cx="11" cy="2" r=".6"/><circle cx="3.7" cy="4.4" r=".6"/><circle cx="6.7" cy="4.4" r=".6"/><circle cx="9.6" cy="4.4" r=".6"/><circle cx="2.2" cy="6.8" r=".6"/><circle cx="5.2" cy="6.8" r=".6"/><circle cx="8.2" cy="6.8" r=".6"/><circle cx="11" cy="6.8" r=".6"/><circle cx="3.7" cy="9" r=".6"/><circle cx="6.7" cy="9" r=".6"/><circle cx="9.6" cy="9" r=".6"/></g></svg>';
 let lang = 'pt';
 try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'pt'; } catch {}
 const root = document.documentElement;
 root.dataset.areaLang = lang;

 function label() {
  return lang === 'en' ? 'Language: English. Switch to Portuguese' : 'Idioma: português. Trocar para inglês';
 }
 function set(next) {
  lang = next === 'en' ? 'en' : 'pt';
  root.dataset.areaLang = lang;
  try { localStorage.setItem(KEY, lang); } catch {}
  const b = document.getElementById('langToggle');
  if (b) { b.setAttribute('aria-label', label()); b.title = lang === 'en' ? 'English' : 'Português'; b.setAttribute('aria-pressed', String(lang === 'en')); }
  document.dispatchEvent(new CustomEvent('furg:lang', {detail: {lang}}));
 }
 function mount() {
  if (document.getElementById('langToggle')) return;
  const theme = document.getElementById('themeToggle');
  if (!theme) return;
  const b = document.createElement('button');
  b.id = 'langToggle'; b.type = 'button'; b.className = 'lang-toggle';
  b.innerHTML = `<span class="lang-track"><span class="lang-mini lang-mini-br">${BR}</span><span class="lang-mini lang-mini-us">${US}</span><span class="lang-knob"><span class="lang-flag lang-flag-br">${BR}</span><span class="lang-flag lang-flag-us">${US}</span></span></span>`;
  b.setAttribute('aria-label', label()); b.title = lang === 'en' ? 'English' : 'Português'; b.setAttribute('aria-pressed', String(lang === 'en'));
  b.addEventListener('click', () => set(lang === 'en' ? 'pt' : 'en'));
  theme.before(b);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once: true}); else mount();
 globalThis.FurgLang = {get: () => lang, set, t: v => Array.isArray(v) ? (lang === 'en' ? v[1] ?? v[0] : v[0]) : v};
})();
