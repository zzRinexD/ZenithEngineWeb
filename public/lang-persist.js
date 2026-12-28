(function () {
  const DB_NAME = 'zenith_lang';
  const STORE_NAME = 'settings';
  const KEY = 'lang';
  const LS_KEY = 'zenith_lang';
  const VALID_LANGS = ['en', 'es', 'pt', 'fr', 'it', 'de', 'ru', 'pl', 'ja', 'zh-hans', 'zh-hant', 'ko'];
  const BASE_BY_LANG = {
    en: '/',
    es: '/es/',
    pt: '/pt/',
    fr: '/fr/',
    it: '/it/',
    de: '/de/',
    ru: '/ru/',
    pl: '/pl/',
    ja: '/ja/',
    'zh-hans': '/zh-hans/',
    'zh-hant': '/zh-hant/',
    ko: '/ko/',
  };

  function lsGet() {
    try {
      var v = localStorage.getItem(LS_KEY);
      if (VALID_LANGS.indexOf(v) !== -1) return v;
    } catch (e) {}
    return null;
  }
  function lsSet(code) {
    try { localStorage.setItem(LS_KEY, code); } catch (e) {}
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      try {
        var req = indexedDB.open(DB_NAME, 1);
        req.onerror = function () { reject(req.error); };
        req.onsuccess = function () { resolve(req.result); };
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
        };
      } catch (e) {
        reject(e);
      }
    });
  }

  function idbGet() {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var store = tx.objectStore(STORE_NAME);
        var req = store.get(KEY);
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
        tx.oncomplete = function () { db.close(); };
      });
    });
  }
  function idbSet(code) {
    return openDb()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, 'readwrite');
          var store = tx.objectStore(STORE_NAME);
          var req = store.put(code, KEY);
          req.onsuccess = function () { resolve(); };
          req.onerror = function () { reject(req.error); };
          tx.oncomplete = function () { db.close(); };
        });
      })
      .catch(function () {});
  }

  function saveLang(code) {
    if (VALID_LANGS.indexOf(code) === -1) return Promise.resolve();
    lsSet(code);
    return idbSet(code);
  }

  function getLang() {
    var v = lsGet();
    if (v) return Promise.resolve(v);
    return idbGet()
      .then(function (r) {
        if (r && VALID_LANGS.indexOf(r) !== -1) {
          lsSet(r);
          return r;
        }
        return undefined;
      })
      .catch(function () {
        return undefined;
      });
  }

  window.saveLang = saveLang;
  window.getLang = getLang;

  function parseLocale(path) {
    var sorted = VALID_LANGS.map(function (c) {
      return { code: c, base: BASE_BY_LANG[c] };
    }).sort(function (a, b) {
      return b.base.length - a.base.length;
    });
    for (var i = 0; i < sorted.length; i++) {
      var code = sorted[i].code;
      var base = sorted[i].base;
      if (base === '/') continue;
      var b = base.endsWith('/') ? base.slice(0, -1) : base;
      if (path === b) return { lang: code, rest: '/' };
      if (path.indexOf(b + '/') === 0) return { lang: code, rest: path.slice(b.length) };
    }
    return { lang: 'en', rest: path };
  }

  function localizePath(path, toLang) {
    var rest = parseLocale(path).rest;
    var toBase = BASE_BY_LANG[toLang];
    if (toBase === '/') return rest === '/' ? '/' : rest;
    var toNoSlash = toBase.endsWith('/') ? toBase.slice(0, -1) : toBase;
    return toNoSlash + (rest === '/' ? '/' : rest);
  }

  // Keep IndexedDB in sync when Starlight's language selector is used.
  document.addEventListener(
    'change',
    function (e) {
      try {
        var t = e.target;
        if (t && t.tagName === 'SELECT' && t.closest && t.closest('starlight-lang-select')) {
          var locale = parseLocale((t.value || '') + (String(t.value || '').endsWith('/') ? '' : '/')).lang;
          if (VALID_LANGS.indexOf(locale) !== -1) saveLang(locale);
        }
      } catch (err) {}
    },
    true
  );

  try {
    var currentLang = parseLocale(location.pathname).lang;
    getLang().then(function (saved) {
      if (saved && VALID_LANGS.indexOf(saved) !== -1 && saved !== currentLang) {
        var newPath = localizePath(location.pathname, saved);
        if (newPath && newPath !== location.pathname) {
          location.replace(newPath);
          return;
        }
      }
      saveLang(currentLang);
    });
  } catch (e) {}
})();
