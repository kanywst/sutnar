/* Measures the page it runs in and returns {summary, findings, inventory}.
   No dependencies, no network, changes nothing on the page.
   Paste the file into a browser tool's evaluate call, or run scripts/audit.mjs <url>.
   "fail" breaks a standard, "warn" breaks guidance, "look" needs a person or a screenshot. */
(() => {
  const MAX = 8; // examples kept per rule
  const found = new Map();
  const add = (rule, level, message, el, measured) => {
    if (!found.has(rule)) found.set(rule, { rule, level, message, count: 0, examples: [] });
    const f = found.get(rule);
    f.count++;
    if (f.examples.length < MAX) f.examples.push({ at: el ? path(el) : null, text: el ? words(el) : null, measured });
  };
  const words = (el) => (el.innerText || el.getAttribute('aria-label') || el.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 50);
  const path = (el) => {
    const out = [];
    for (let e = el; e && e !== document.documentElement && out.length < 4; e = e.parentElement) {
      if (e.id) { out.unshift('#' + CSS.escape(e.id)); break; }
      const same = e.parentElement ? [...e.parentElement.children].filter((c) => c.tagName === e.tagName) : [e];
      out.unshift(e.tagName.toLowerCase() + (same.length > 1 ? `:nth-of-type(${same.indexOf(e) + 1})` : ''));
    }
    return out.join(' > ');
  };

  // Colours go through a canvas so oklch(), color-mix() and names all become sRGB bytes.
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const rgba = (c) => {
    if (!memo.has(c)) {
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
      const d = cx.getImageData(0, 0, 1, 1).data; memo.set(c, [d[0], d[1], d[2], d[3] / 255]);
    }
    return memo.get(c);
  };
  const over = (a, b) => { const k = a[3] + b[3] * (1 - a[3]); return k ? [0, 1, 2].map((i) => (a[i] * a[3] + b[i] * b[3] * (1 - a[3])) / k).concat(k) : [0, 0, 0, 0]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // The colour behind an element, or null where an image, gradient, blend or opacity makes it unknowable from styles.
  const behind = (el) => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage !== 'none' || s.mixBlendMode !== 'normal' || s.filter !== 'none' || (s.backdropFilter && s.backdropFilter !== 'none')) return null;
      if (+s.opacity < 1) return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
      if (s.position === 'fixed' || s.position === 'absolute') return null;
    }
    return layers.reverse().reduce((b, l) => over(l, b), [255, 255, 255, 1]);
  };

  const shown = (el) => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) return false; // visually hidden text
    return !el.closest('[inert],[aria-hidden="true"],[role="img"] *,[data-audit-ignore]');
  };
  // Pictures built from HTML (role="img") and deliberate bad examples (data-audit-ignore) are left out, and counted.
  const ignored = document.querySelectorAll('[data-audit-ignore]').length;
  const all = [...document.body.querySelectorAll('*')].filter((e) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(e.tagName) && !e.closest('svg') && shown(e));
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim();
  const texts = all.filter((e) => ownText(e));
  const cjk = /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/;
  const count = (map, k) => map.set(k, (map.get(k) || 0) + 1);
  const fonts = new Map(), sizes = new Map(), colours = new Map(), radii = new Map(), shadows = new Map();
  let unknownContrast = 0;

  // Lines of text as drawn. Box height would count empty space in a tall cell.
  const range = document.createRange();
  const lineCount = (el, lh) => { range.selectNodeContents(el); let n = 0, y = -Infinity; for (const q of [...range.getClientRects()].filter((q) => q.width && q.height).map((q) => (q.top + q.bottom) / 2).sort((a, b) => a - b)) if (q - y > lh * 0.6) { n++; y = q; } return n; };

  for (const el of texts) {
    const s = getComputedStyle(el), t = ownText(el), px = parseFloat(s.fontSize), r = el.getBoundingClientRect();
    count(fonts, s.fontFamily.split(',')[0].replace(/["']/g, '')); count(sizes, px); count(colours, s.color);
    const off = el.closest(':disabled,[aria-disabled="true"]');
    if (!off && /[\p{L}\p{N}]/u.test(t)) {
      const bg = behind(el);
      if (!bg || s.backgroundClip === 'text') unknownContrast++;
      else {
        const big = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700), need = big ? 3 : 4.5;
        const got = ratio(over(rgba(s.color), bg), bg);
        if (got < need) add('text-contrast', 'fail', 'Text contrast is below WCAG 2.2 SC 1.4.3 (4.5:1, or 3:1 for large text).', el, `${got.toFixed(2)}:1, needs ${need}:1`);
      }
    }
    if (px < 12) add('small-text', 'warn', 'Text is smaller than 12px.', el, px + 'px');
    const block = ['P', 'LI', 'DD', 'BLOCKQUOTE', 'TD', 'DIV'].includes(el.tagName);
    const full = (el.innerText || '').trim();
    if (block && s.display !== 'inline') {
      const lh = s.lineHeight === 'normal' ? px * 1.2 : parseFloat(s.lineHeight), lines = lineCount(el, lh);
      if (lines >= 3 && !el.querySelector('p,ul,ol,div,table')) {
        const isJa = cjk.test(full), per = (isJa ? [...full].reduce((n, c) => n + (c < '\u0300' ? 0.5 : 1), 0) : full.length) / lines, // in Japanese text two Latin letters fill one square
          lim = isJa ? 40 : 80;
        if (per > lim * 1.05) add('line-length', 'warn', 'Lines are longer than the WCAG SC 1.4.8 ceiling (80 characters, 40 for CJK).', el, `about ${Math.round(per)} characters per line`);
        if (lh / px < (isJa ? 1.5 : 1.4)) add('line-height', 'warn', 'Lines of running text are set tight (under 1.4, or 1.5 for Japanese).', el, (lh / px).toFixed(2));
        if (s.textAlign === 'center') add('centred-paragraph', 'warn', 'A paragraph of three lines or more is centred.', el, lines + ' lines');
        if (s.textAlign === 'justify' && !isJa) add('justified-text', 'warn', 'Latin text is justified.', el, lines + ' lines');
      }
    }
  }

  // Controls
  const focusable = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],[role=menuitem]';
  const controls = all.filter((e) => e.matches(focusable) && !e.matches(':disabled'));
  const boxes = controls.map((e) => [e, e.getBoundingClientRect()]);
  for (const [el, r] of boxes) {
    const s = getComputedStyle(el);
    const inline = s.display === 'inline' && el.parentElement && ownText(el.parentElement);
    const label = el.labels?.[0]?.getBoundingClientRect();
    const w = Math.max(r.width, el.matches('[type=checkbox],[type=radio]') && label ? label.width : 0), h = Math.max(r.height, el.matches('[type=checkbox],[type=radio]') && label ? label.height : 0);
    if (!inline && (w < 24 || h < 24)) {
      // SC 2.5.8 spacing exception: a 24px circle on the target must not touch another target or its circle
      const cxx = r.x + r.width / 2, cyy = r.y + r.height / 2;
      const crowded = boxes.some(([o, q]) => {
        if (o === el || o.contains(el) || el.contains(o)) return false;
        const dx = Math.max(q.left - cxx, 0, cxx - q.right), dy = Math.max(q.top - cyy, 0, cyy - q.bottom);
        const small = q.width < 24 || q.height < 24;
        return Math.hypot(dx, dy) < 12 || (small && Math.hypot(q.x + q.width / 2 - cxx, q.y + q.height / 2 - cyy) < 24);
      });
      if (crowded) add('target-size', 'fail', 'A target is under 24 by 24 CSS px and too close to another one (WCAG 2.2 SC 2.5.8).', el, `${Math.round(r.width)} x ${Math.round(r.height)}px`);
    }
    if (el.matches('input:not([type=submit]):not([type=button]):not([type=image]):not([type=reset]),select,textarea')) {
      const named = el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title;
      if (!named) add('field-label', 'fail', 'A form field has no label. A placeholder does not count as a visible label.', el, el.placeholder ? `placeholder only: "${el.placeholder}"` : 'no name');
      else if (!el.labels?.length && !el.getAttribute('aria-labelledby') && !el.matches('[type=search],[role=searchbox],[role=combobox]')) add('visible-label', 'warn', 'The field is named for screen readers only. Sighted users lose the name once they type.', el, el.placeholder ? `placeholder: "${el.placeholder}"` : 'aria-label or title only');
      // SC 1.4.11: a text field needs an edge or a fill that stands out at 3:1
      const around = el.parentElement && behind(el.parentElement), fill = behind(el);
      if (around && fill && !el.matches('[type=checkbox],[type=radio],[type=range],[type=color],[type=file]')) {
        const edges = ['Top', 'Right', 'Bottom', 'Left'].filter((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none').map((k) => ratio(over(rgba(s[`border${k}Color`]), around), around));
        const best = Math.max(ratio(fill, around), ...edges);
        if (best < 3 && s.boxShadow === 'none') add('field-edge', 'fail', 'The edge of a field is hard to see (WCAG SC 1.4.11 asks for 3:1).', el, `${best.toFixed(2)}:1, needs 3:1`);
      }
      if (parseFloat(s.fontSize) < 16 && !el.matches('[type=checkbox],[type=radio],[type=range],[type=color],[type=file]')) add('field-font-size', 'warn', 'Field text under 16px makes iOS Safari zoom the page on focus.', el, s.fontSize);
    } else {
      const name = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.innerText?.trim() || el.title || el.value || el.querySelector('img[alt]:not([alt=""]),svg title,svg[aria-label]');
      if (!name) add('control-name', 'fail', 'A button or link has no accessible name (WCAG SC 4.1.2).', el, el.tagName.toLowerCase());
      if (/^(submit|click here|here|ok|read more|learn more|送信|こちら|詳しくはこちら)$/i.test((el.innerText || el.value || '').trim())) add('vague-label', 'warn', 'The label does not say what happens.', el, words(el) || el.value);
    }
  }
  for (const el of all) if (el.onclick && !el.matches(focusable) && el.tabIndex < 0) add('fake-button', 'fail', 'A clickable element cannot be reached by keyboard (WCAG SC 2.1.1).', el, el.tagName.toLowerCase());

  // Structure
  if (texts.length < 10) add('little-text', 'warn', 'Very little text was found. The page may not have finished rendering, or an error page was measured.', null, texts.length + ' text elements');
  const heads = all.filter((e) => /^H[1-6]$/.test(e.tagName));
  const h1 = heads.filter((h) => h.tagName === 'H1').length;
  if (h1 !== 1) add('one-h1', 'warn', 'The page should have one h1.', null, h1 + ' found');
  heads.forEach((h, i) => { if (i && +h.tagName[1] - +heads[i - 1].tagName[1] > 1) add('heading-skip', 'warn', 'A heading level is skipped.', h, `${heads[i - 1].tagName} then ${h.tagName}`); });
  for (const img of document.images) if (!img.hasAttribute('alt') && shown(img)) add('image-alt', 'fail', 'An image has no alt attribute (WCAG SC 1.1.1).', img, img.src.slice(-40));
  if (!document.documentElement.lang) add('page-lang', 'fail', 'The html element has no lang (WCAG SC 3.1.1).', null, 'missing');
  const vp = document.querySelector('meta[name=viewport]')?.content || '';
  if (!vp) add('viewport', 'warn', 'No viewport meta tag, so phones show a shrunken desktop page.', null, 'missing');
  if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?\s*(,|$)/i.test(vp)) add('zoom-blocked', 'fail', 'Zoom is disabled (WCAG SC 1.4.4).', null, vp);
  const doc = document.scrollingElement;
  if (doc.scrollWidth > innerWidth + 1) {
    const wide = all.filter((e) => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 1)[0];
    add('sideways-scroll', innerWidth <= 320 ? 'fail' : 'warn', 'The page scrolls sideways (WCAG SC 1.4.10 at 320px).', wide, `${doc.scrollWidth}px of content in ${innerWidth}px`);
  }

  // Motion
  let guarded = false;
  const walk = (rules) => { for (const r of rules) { if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) guarded = true; if (r.cssRules) walk(r.cssRules); } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch { /* another origin */ } }
  const loops = document.getAnimations().filter((a) => !a.effect?.target?.closest('[data-audit-ignore]') && a.effect?.getComputedTiming?.().iterations === Infinity);
  if (loops.length && !guarded) add('reduced-motion', 'warn', 'Something animates forever and no style answers prefers-reduced-motion.', loops[0].effect.target, loops.length + ' endless animations');

  // Sameness: habits that make a page look generated. None is wrong alone, so they are "look", not "fail".
  const hue = (c) => { const [r, g, b] = c.map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.15) return -1; const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; };
  for (const el of all) {
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width > 40 && r.height > 20) {
      if (s.borderRadius !== '0px') count(radii, s.borderRadius);
      if (s.boxShadow !== 'none') count(shadows, s.boxShadow);
      if (/gradient/.test(s.backgroundImage)) {
        const hs = (s.backgroundImage.match(/(?:rgba?|oklch|oklab|color)\([^)]*\)/g) || []).map((c) => hue(rgba(c))).filter((h) => h >= 0);
        if (hs.length > 1 && hs.every((h) => h >= 215 && h <= 330)) add('indigo-gradient', 'look', 'A blue-to-purple gradient, the most common generated look.', el, s.backgroundImage.slice(0, 80));
      }
      if (s.backgroundClip === 'text' && /gradient/.test(s.backgroundImage)) add('gradient-text', 'look', 'Text filled with a gradient.', el, '');
    }
    const t = ownText(el);
    if (t && /^[\p{Extended_Pictographic}\uFE0F]+$/u.test(t) && !/^[\d#*©®™]+$/.test(t)) add('emoji-icon', 'look', 'An emoji is used as an icon.', el, t);
    if (t && r.height < 40 && s.textTransform === 'uppercase' && parseFloat(s.letterSpacing) > 0.5 && parseFloat(s.fontSize) <= 14) {
      const next = el.nextElementSibling || el.parentElement?.nextElementSibling;
      if (next && (/^H[1-3]$/.test(next.tagName) || next.querySelector?.('h1,h2,h3'))) add('eyebrow', 'look', 'A small spaced capital label sits above a heading.', el, '');
    }
  }
  const groups = new Map();
  for (const el of all) {
    const p = el.parentElement, s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width < 160 || r.height < 90 || (s.borderRadius === '0px' && s.boxShadow === 'none')) continue;
    if (!groups.has(p)) groups.set(p, []);
    groups.get(p).push([el, Math.round(r.width)]);
  }
  for (const g of groups.values()) if (g.length >= 3 && new Set(g.map((x) => x[1])).size === 1 && g.every(([e]) => e.querySelector('h2,h3,h4') && (e.querySelector('svg,img') || /\p{Extended_Pictographic}/u.test(e.innerText)))) add('icon-card-row', 'look', 'A row of same-size cards, each an icon, a heading and a line of text.', g[0][0], g.length + ' cards');

  const top = (m, n = 12) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, uses]) => ({ value, uses }));
  if (sizes.size > 10) add('many-sizes', 'warn', 'More than 10 font sizes: no type scale is holding.', null, sizes.size + ' sizes');
  if (fonts.size > 3) add('many-fonts', 'warn', 'More than three font families.', null, [...fonts.keys()].join(', '));
  const order = { fail: 0, warn: 1, look: 2 };
  const findings = [...found.values()].sort((a, b) => order[a.level] - order[b.level] || b.count - a.count);
  const total = (l) => findings.filter((f) => f.level === l).length;
  return {
    page: location.href, viewport: [innerWidth, innerHeight],
    summary: { fail: total('fail'), warn: total('warn'), look: total('look'), textElements: texts.length, contrastNotMeasured: unknownContrast, ignoredRegions: ignored },
    findings,
    inventory: { fonts: top(fonts), fontSizes: top(sizes), textColours: top(colours), radii: top(radii), shadows: top(shadows) },
    notChecked: ['focus visibility', 'keyboard order', 'hover styles', 'states that were not on screen (open the empty, loading and error ones and run this again)', 'click handlers added with addEventListener', 'meaning carried by colour alone', 'contrast over images and gradients', 'whether the layout suits the task'],
  };
})()
