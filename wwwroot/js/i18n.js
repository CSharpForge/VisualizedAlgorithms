/*
 * Site language support (English + Arabic).
 *
 * English is the source text: it stays in the Razor views and in the page scripts. A dictionary
 * (wwwroot/js/locales/<lang>.<page>.js) maps English text to the other language, and this file
 * translates the DOM as it is rendered, so the algorithm engine and the renderers need no changes.
 *
 * Dictionary keys are English strings. A key that contains {0}, {1}... is a pattern: the numbered
 * parts are captured and put into the translation, after being translated themselves
 * ("Visit {0}; queue: {1}" matches "Visit A; queue: empty").
 *
 * The server picks lang/dir on <html> from the `vs-lang` cookie (see Localization/SiteLanguage.cs);
 * this script writes that cookie when the visitor changes language, and re-translates in place.
 */
(function (global) {
  "use strict";

  const COOKIE = "vs-lang";
  const SUPPORTED = ["en", "ar"];
  const RTL = ["ar"];
  const LRI = "⁦"; // left-to-right isolate: keeps "O(n log n)" or "A -> B" intact inside Arabic
  const PDI = "⁩";
  const MAX_DEPTH = 3;

  const norm = (text) => text.replace(/\s+/g, " ").trim();
  const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const hasLatin = (text) => /[A-Za-z]/.test(text);

  // Latin words, code and numbers inside translated text, e.g. "O(n log n)", "F({0}) = {1}", "BFS".
  // An opening bracket right before the first letter belongs to the run, so "(Bubble Sort)" is isolated whole.
  const LATIN_RUN =
    /[([]?[A-Za-z][\w.:+*/=<>()[\]\-²^|%'~{}]*(?:[ ,]+[\w.:+*/=<>()[\]\-²^|%'~{}]+)*/g;

  /** Wraps every Latin run of a translation in an LTR isolate so brackets and operators do not flip. */
  function isolate(text) {
    return text.replace(LATIN_RUN, (run) => {
      let tail = "";
      while (/[.,:;]$/.test(run)) {
        tail = run.slice(-1) + tail;
        run = run.slice(0, -1);
      }
      return LRI + run + PDI + tail;
    });
  }

  /**
   * A captured piece of English (an id, a number, an arrow) must stay left-to-right too. A capture
   * that was translated already carries its own isolates and reads right to left: leave it alone.
   */
  const isolateCapture = (text) =>
    /[A-Za-z=<>]/.test(text) && !/[\u0600-\u06FF]/.test(text) ? LRI + text + PDI : text;

  function compile(key, value) {
    const parts = norm(key).split(/\{(\d+)\}/);
    let source = "^";
    const groups = [];
    let literal = 0;
    parts.forEach((part, i) => {
      if (i % 2 === 0) {
        source += escapeRe(part);
        literal += part.length;
      } else {
        source += "([\\s\\S]+?)";
        groups.push(Number(part));
      }
    });
    return { re: new RegExp(source + "$"), groups, literal, value };
  }

  /**
   * A translator with its own dictionaries. Pure (no DOM), so it can be unit tested in Node.
   * `translate(lang, text)` returns the text unchanged when there is no entry.
   */
  function createTranslator() {
    const dicts = {};
    const caches = {};
    const missing = new Set();

    function dict(lang) {
      return (dicts[lang] ||= { exact: new Map(), patterns: [] });
    }

    function add(lang, entries) {
      const d = dict(lang);
      for (const [key, raw] of Object.entries(entries)) {
        const value = isolate(raw);
        if (/\{\d+\}/.test(key)) d.patterns.push(compile(key, value));
        else d.exact.set(norm(key), value);
      }
      d.patterns.sort((a, b) => b.literal - a.literal);
      caches[lang] = new Map();
    }

    function lookup(lang, key, depth) {
      const d = dicts[lang];
      if (!d) return null;
      const exact = d.exact.get(key);
      if (exact !== undefined) return exact;
      for (const p of d.patterns) {
        const m = p.re.exec(key);
        if (!m) continue;
        const caps = {};
        p.groups.forEach((n, i) => (caps[n] = m[i + 1]));
        return p.value.replace(/\{(\d+)\}/g, (_, n) =>
          caps[n] === undefined ? "" : isolateCapture(inner(lang, caps[n], depth + 1)),
        );
      }
      return null;
    }

    function inner(lang, text, depth) {
      const key = norm(text);
      if (!hasLatin(key)) return text;
      if (depth > MAX_DEPTH) return text;
      const cache = (caches[lang] ||= new Map());
      let out = cache.get(key);
      if (out === undefined) {
        out = lookup(lang, key, depth);
        if (depth === 0) cache.set(key, out);
      }
      if (out === null || out === undefined) return text;
      const lead = text.match(/^\s*/)[0];
      const trail = text.slice(lead.length).match(/\s*$/)[0];
      return lead + out + trail;
    }

    function translate(lang, text) {
      if (typeof text !== "string" || lang === "en" || !dicts[lang]) return text;
      const out = inner(lang, text, 0);
      if (out === text && /[A-Za-z]{3,}/.test(text)) missing.add(norm(text));
      return out;
    }

    return { add, translate, has: (lang) => !!dicts[lang], missing };
  }

  const api = { createTranslator, isolate, SUPPORTED, RTL };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  // ── Browser wiring ───────────────────────────────────────────────────────────────────────
  const root = document.documentElement;
  const script = document.currentScript;
  const base = script && script.src ? script.src.replace(/i18n\.js.*$/, "") : "/js/";
  const translator = createTranslator();

  let lang = SUPPORTED.includes(root.lang) ? root.lang : "en";

  const SKIP = 'script,style,noscript,pre,code,textarea,[translate="no"],.vs-pseudocode';
  const ATTRS = ["aria-label", "title", "placeholder", "alt"];
  const textRecords = new WeakMap(); // Text node -> { orig, shown }
  const attrRecords = new WeakMap(); // Element -> { [attr]: { orig, shown } }

  const tr = (text) => translator.translate(lang, text);

  function translateText(node) {
    const rec = textRecords.get(node);
    const orig = rec && node.data === rec.shown ? rec.orig : node.data;
    const shown = lang === "en" ? orig : tr(orig);
    if (shown !== node.data) node.data = shown;
    if (shown !== orig || rec) textRecords.set(node, { orig, shown });
  }

  function translateAttrs(el) {
    for (const name of ATTRS) {
      if (!el.hasAttribute(name)) continue;
      const recs = attrRecords.get(el) || {};
      const rec = recs[name];
      const current = el.getAttribute(name);
      const orig = rec && current === rec.shown ? rec.orig : current;
      const shown = lang === "en" ? orig : tr(orig);
      if (shown !== current) el.setAttribute(name, shown);
      if (shown !== orig || rec) {
        recs[name] = { orig, shown };
        attrRecords.set(el, recs);
      }
    }
  }

  const insideSkipped = (node) => {
    const el = node.nodeType === 1 ? node : node.parentElement;
    return !!el && !!el.closest(SKIP);
  };

  function apply(node) {
    if (!node || insideSkipped(node)) return;
    if (node.nodeType === 3) return translateText(node);
    if (node.nodeType !== 1 && node.nodeType !== 9) return;
    if (node.nodeType === 1) translateAttrs(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.nodeType === 1 && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.nodeType === 3) translateText(n);
      else translateAttrs(n);
    }
  }

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "childList") r.addedNodes.forEach(apply);
      else if (r.type === "characterData") apply(r.target);
      else if (r.type === "attributes" && !insideSkipped(r.target)) translateAttrs(r.target);
    }
    observer.takeRecords(); // drop the mutations this pass made itself
  });

  function refresh() {
    apply(document);
  }

  function writeCookie(code) {
    try {
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COOKIE}=${code}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    } catch (e) {
      /* cookies blocked: the choice just will not persist */
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("Could not load " + src));
      document.head.appendChild(el);
    });
  }

  /** The dictionaries a language needs on this page (common + this page's). */
  function ensureLoaded(code) {
    if (code === "en" || translator.has(code)) return Promise.resolve();
    const page = root.dataset.vsPage;
    const files = [`${base}locales/${code}.common.js`];
    if (page) files.push(`${base}locales/${code}.${page}.js`);
    return Promise.all(files.map(loadScript));
  }

  function syncPickers() {
    document.querySelectorAll("[data-lang-select]").forEach((select) => {
      if (select.value !== lang) select.value = lang;
    });
  }

  function commit(code) {
    lang = code;
    root.lang = code;
    root.dir = RTL.includes(code) ? "rtl" : "ltr";
    refresh();
    syncPickers();
    document.dispatchEvent(new CustomEvent("vs:languagechange", { detail: { lang: code } }));
  }

  function setLanguage(code) {
    if (!SUPPORTED.includes(code) || code === lang) return Promise.resolve();
    writeCookie(code);
    return ensureLoaded(code).then(
      () => commit(code),
      () => syncPickers(), // dictionary failed to load: stay on the current language
    );
  }

  const registry = {
    get lang() {
      return lang;
    },
    languages: SUPPORTED,
    tr,
    setLanguage,
    /** Dictionaries call this; a late one re-translates the page. */
    add(code, entries) {
      translator.add(code, entries);
      if (code === lang) refresh();
    },
    /** English strings that were rendered while a dictionary was active but had no entry. */
    missing: () => [...translator.missing].sort(),
  };
  global.VSI18n = registry;

  observer.observe(document, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });

  document.addEventListener("DOMContentLoaded", () => {
    refresh();
    syncPickers();
    document.querySelectorAll("[data-lang-select]").forEach((select) => {
      select.addEventListener("change", () => setLanguage(select.value));
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
