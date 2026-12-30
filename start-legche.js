'use strict';
/* Темы 15–20: самые нужные новые слова обязательные (35 и больше), остальные в занятии «Ещё слова» по желанию (автор 30.12).
   up — из «Ещё слова» в обязательные, down — из обязательных в необязательные. Главы, правила и тексты не меняются */
(() => {
const K = window.KURSHI, { E, BANK: B } = K._, nk = s => String(s).normalize('NFC'), W = s => s.split(',').map(x => nk(x.trim())).filter(Boolean);
const PLAN = {
  gen: { up: 'रिश्तेदार, मकान, पता, याद करना, प्यारा, आवाज़, भारी, पत्थर, माँ-बाप, बेलारूस, असली, घरवाले, ख़ास, गोद, चाँदी, निशानी, मुस्कान', down: '' },
  sost: { up: ', मेट्रो, बस स्टॉप, ऑटो, शौचालय, दवा की दुकान, एटीएम, मशहूर, के अलावा, के बजाय, के दौरान, के कारण, के यहाँ, धर्म, चेहरा', down: 'ताक़त, चाकू, प्लेट, पनीर, प्याज़, मसाला' },
  svyaz: { up: 'भैया, महिला, पापा, दुखी, कहानी, मज़ेदार, बेलारूसी, दीदी, सचमुच, असल में, वैसे, यानी, बाक़ी, पागल, होशियार, ईमानदार, हैरान, अजनबी, सभी, श्री, मम्मी, सुरक्षित', down: 'कलाकार, मज़बूत, जापान, जर्मनी' },
  vopr: { up: 'मतलब, नंबर, कई, सच, मोबाइल, कुछ और, पर्स, कहाँ से, कब से, कब तक, किसे, कोई भी, कोई और, कहीं नहीं, हर जगह, बहुत कुछ, अलग, अजीब, राज़', down: 'कंघी, लिफ़ाफ़ा, कैंची, पेंसिल, कैमरा, कंप्यूटर, आज कौन-सा व्रत है?, मुझे मालूम नहीं।, एक सवाल है।, सच?, चश्मा' },
  chis: { up: 'तोहफ़ा, क़ीमत, छुट्टे, बोतल, कार्ड, बिल, रसीद, छूट, कुल, मुफ़्त, भाव, हिसाब, आख़िरी, पाँचवाँ, छठा, पैकेट', down: 'अलग-अलग डिब्बे में दीजिए।, लाल क़िला चलेंगे?, करोड़, सवा, यह ज़्यादा है, सौ रुपये ठीक हैं।, यह बहुत महँगा है।' },
  obyk: { up: 'आदत, धीरे-धीरे, आमतौर पर, बार-बार, पूजा करना, बर्तन धोना, काम पर जाना, पहले… फिर…, नाश्ता करना, बातें करना, दिन भर, रात को, सुबह-सुबह, ज़्यादातर, ठहरना, बिताना, बजना, बोर, मुँह धोना, चखना', down: '' } };
/* редкие слова: не учим и не спрашиваем, в главе остаётся только перевод по нажатию (автор 30.12: «латунь, плотник зачем?») */
const DROP = new Set(W('संदूक, पीतल, कंगन, मीनार, गुंबद, फ़व्वारा, नुक्कड़, फाटक, लंगर, मोची, बढ़ई, संगीतकार, माली, लिफ़ाफ़ा, शंख, अशुभ, जूठा, तराज़ू, थोक, पचासी, चाशनी, खोया, कड़ाही, गूँथना, मैदा'));
/* фразы, которые уже выучены в «Живых фразах» тем 1–10, второй раз карточками не даём */
const bare = s => nk(s).replace(/[।!?]/g, '').trim(), FR = new Set(Object.values(K._.FRAZY).flatMap(f => f.ph).map(bare).filter(x => / /.test(x)));
K.ROUTE.slice(11).forEach(T => { T.les.forEach(L => { L.s = L.s.map(s => s.list ? { ...s, list: s.list.filter(w => !FR.has(bare(w[0]))) } : s).filter(s => !s.list || s.list.length); }); T.words = T.words.filter(w => !FR.has(bare(w[0]))); });
/* темы 21–41: убраны только самые редкие; всё, что нужно в разговоре, кино и чтении, остаётся, даже если слов больше 35 (автор 30.12) */
const DROP2 = new Set(W('झालर, दहलीज़, पंखुड़ी, मरहम, फुलझड़ी, कैरम, गीज़र, मच्छरदानी, भोग, रेवड़ी, माँझा, अलाव, पंचांग, वीणा, ओस, मधुमक्खी, बेलपत्र, गुझिया, ठंडाई, टोली, झाग, चुस्की, झाँकी, दूरबीन, सुराही, गमछा, टंकी, हथौड़ा, कील, छिलका, चप्पू, जुलाहा, नाविक, भूलभुलैया, झुर्री, संकरा, पोखर, फफूँद, भुट्टा, ओला, फुहार, बौछार, मुँहबोला, शगुन, ग्वाला, मोरपंख, मटकी, मथना, पिरामिड, रँभाना, कालिख, झुलसना, शॉर्ट सर्किट, अग्निशामक, लपट, कुम्हार, लुहार, करघा, उबटन, रंगवाला, छापना, टाइल, निर्यात, लागत, कपास, सीमेंट, शिल्प, बुनना, रंगवाना, छपवाना, पुतला, समधी, समधिन, मिलान, गृहस्थी, घुँघरू, लोटा, पांडुलिपि, मूर्तिकार, वरमाला, शहनाई, हारमोनियम, पंडाल, गुब्बारेवाला, चूड़ीवाली, दोना, बोहनी, बहीखाता, पुताई, तोरण, इमरती, मठरी, कंदील, लेबल, मिलावट, पुश्तैनी, फेरीवाला, ठेलेवाला, गल्ला, कबाड़ीवाला, पानवाला, दाढ़ीवाला, कंकड़, जिल्द, हाशिया, श्लोक, सियार, मछुआरा, सिवइयाँ, ईदी, मात्रा, रब राखा, लिखावट, कड़वाहट'));
PLAN.chis.downX = [nk('यह ज़्यादा है, सौ रुपये ठीक हैं।')];   // запятая внутри фразы
const tok = s => nk(s).split(/[^\u0900-\u0963\u200d]+/).filter(Boolean), stem = w => w.replace(/(ियाँ|ियों|ाओं|ाएँ|ें|ों|ना|ता|ती|ते|ा|ी|े|ो|ओ|इए|िए)$/, '');
const key = t => { const s = stem(t); return s.length > 2 ? s : t; }, chunk = (a, n) => { const k = Math.ceil(a.length / n), o = []; for (let i = 0; i < k; i++) o.push(a.slice(Math.round(i * a.length / k), Math.round((i + 1) * a.length / k))); return o; };
const pairs = (t, ws) => ({ P: [t, ws.map(w => `${w[0]} = ${String(w[1]).replace(/ = /g, ' ')}`).join('\n')] });
const ids = K.ROUTE.map(t => t.id), OPT = new Map(), core = new Set(), seen = new Set(), REP = K._.LEG = {};
K.ROUTE.slice(0, ids.indexOf('gen')).forEach(T => T.words.forEach(w => { seen.add(nk(w[0])); tok(w[0]).forEach(x => core.add(key(x))); }));
/* 1. какие слова обязательные */
Object.entries(PLAN).forEach(([id, p]) => { const T = K.themes[id], up = new Set(W(p.up)), down = new Set([...W(p.down), ...(p.downX || [])]), must = [], more = [], mine = new Set();
  T.les.forEach(L => L.s.forEach(s => (s.list || []).forEach(w => { const h = nk(w[0]); if (seen.has(h) || mine.has(h)) return; mine.add(h); w._x = /^Ещё слова(,|$)/.test(s.t); ((w._x && !up.has(h)) || down.has(h) ? more : must).push(w); })));
  [...up].forEach(h => { if (!must.some(w => nk(w[0]) === h)) throw new Error(id + ': нет слова ' + h); });
  must.forEach(w => { seen.add(nk(w[0])); tok(w[0]).forEach(x => core.add(key(x))); }); more.forEach(w => { seen.add(nk(w[0])); OPT.set(nk(w[0]), w); }); REP[id] = { must, more: more.filter(w => !DROP.has(nk(w[0]))), drop: more.filter(w => DROP.has(nk(w[0]))) }; });
const lost = [...DROP].filter(h => !Object.values(REP).some(r => r.drop.some(w => nk(w[0]) === h))); if (lost.length) throw new Error('DROP: нет слов ' + lost.join(', '));
K.ROUTE.slice(21).forEach(T => T.les.forEach(L => L.s.forEach(s => (s.list || []).forEach(w => { if (DROP2.has(nk(w[0]))) OPT.set(nk(w[0]), w); }))));
{ const no = [...DROP2].filter(h => !OPT.has(h)); if (no.length) throw new Error('DROP2: нет слов ' + no.join(', ')); }
/* составное из известных слов (काम पर जाना) заданию не мешает */
const hard = new Map([...OPT.keys()].map(h => [h, tok(h).filter(x => !core.has(key(x)))]).filter(([, t]) => t.length));
const need = (text, set) => { const T = new Set(tok(text).map(key)); return [...hard].filter(([h, t]) => (!set || set.has(h)) && t.every(x => T.has(key(x)))).map(([h]) => h); };
const lineT = x => [x.full, x.q, [].concat(x.a || []).slice(0, 1), x.b, x.key && !x.full && !x.q ? x.key : ''].filter(Boolean).join(' ');
K._.need = need; K._.OPT = OPT;
/* 2. перестраиваем темы */
Object.entries(REP).forEach(([id, { must, more, drop }]) => { const T = K.themes[id], M = new Set(must.map(w => nk(w[0]))), O = new Set([...more, ...drop].map(w => nk(w[0]))), dr = new Set(drop.map(w => nk(w[0]))), bk = B[id];
  const sent = [], forms = [];
  Object.entries(bk).forEach(([n, G]) => { if (/^rv/.test(n)) return; if (/^xr/.test(n)) { G.l = G.l.filter(x => !need(lineT(x), O).length && !O.has(nk([].concat(x.a)[0]))); return; } if (G.k === 'S') sent.push(...G.l.filter(x => need(lineT(x), O).length)); if (G.k === 'T') forms.push(...G.l.filter(x => need(lineT(x), O).length)); if (G.k === 'P') G.l = G.l.filter(x => !need(lineT(x), O).length && !O.has(nk(x.a)) && !O.has(nk(x.b))); });
  T.les.forEach((L, l) => { const promo = [], out = [];
    L.s.forEach(s => { if (s.k === 'words' && /^Ещё слова(,|$)/.test(s.t)) { if (!promo.at) { out.push(promo); promo.at = 1; } promo.push(...s.list.filter(w => M.has(nk(w[0])))); return; }
      if (s.list) { s = { ...s, list: s.list.filter(w => !O.has(nk(w[0]))) }; if (!s.list.length) return; }
      if (s.gens && s.gens.every(g => /\.(xw|xh|wp|xr)/.test(g))) { if (s.gens.every(g => /\.xw/.test(g))) return; s = { ...s, gens: s.gens.filter(g => { const [a, b] = g.split('.'); return B[a][b].l.length >= (/\.P$/.test(g) ? 3 : 1); }) }; if (!s.gens.length) return; s.n = Math.min(s.n, s.gens.every(g => /\.P$/.test(g)) ? s.gens.length : s.n); }
      if (s.form === 'sort') s = { ...s, items: s.items.filter(([w]) => !O.has(nk(w))) };
      out.push(s); });
    L.s = out.flatMap(s => { if (!Array.isArray(s)) return [s]; if (!s.length) return []; const n = `up${l}`, st = [{ k: 'words', t: 'Полезные слова', list: s.slice() }]; if (s.length >= 3) { E.bank(id, '', { [n]: pairs('Соедините слово и перевод', s) }); st.push(E.d('Узнать полезные слова', Math.ceil(s.length / 5), `${n}`)); st[1].gens = Array(Math.ceil(s.length / 5)).fill(`${id}.${n}.P`).slice(0, 1); st[1].n = 1; } return st; }); });
  /* занятие по желанию */
  const steps = []; chunk(more, 12).forEach((ws, i, a) => { const t = a.length > 1 ? `, часть ${i + 1} из ${a.length}` : ''; E.bank(id, '', { [`op${i}`]: { T: ['Напишите слово на хинди', ws.map(w => `${w[1]} => ${[w[0], ...(w[2] || [])].join(' // ')}`).join('\n')] }, [`oq${i}`]: pairs('Соедините слово и перевод', ws) });
    steps.push({ k: 'words', t: 'Ещё слова' + t, list: ws, opt: 1 }, { k: 'drill', t: 'Вспомнить слова' + t, n: 10, gens: [`${id}.oq${i}.P`, `${id}.op${i}.T`], opt: 1 }); });
  bk.os = { k: 'S', l: sent.splice(0).filter(x => !need(lineT(x), dr).length).map(x => (sent.push(x), x)) && sent, hint: '' }; bk.ot = { k: 'T', l: forms.splice(0).filter(x => !need(lineT(x), dr).length).map(x => (forms.push(x), x)) && forms, hint: '' };
  if (sent.length + forms.length) steps.push({ k: 'drill', t: 'Фразы с этими словами', n: Math.min(15, sent.length + forms.length), gens: [...(sent.length ? ['ord', 'tr'].map(k => `${id}.os.${k}`) : []), ...(forms.length ? [`${id}.ot.T`] : [])], opt: 1 });
  T.les.splice(T.les.length - 1, 0, { t: 'Ещё слова, по желанию', s: steps }); T.words = T.words.filter(w => !O.has(nk(w[0]))); T.more = more; });
Object.entries(B).forEach(([id, bk]) => { if (PLAN[id]) return; const own = new Set(((K.themes[id] || {}).words || []).map(w => nk(w[0]))); Object.entries(bk).forEach(([n, G]) => { if (/^xr/.test(n) && G.k === 'T') G.l = G.l.filter(x => { const h = nk([].concat(x.a)[0]); return own.has(h) || !OPT.has(h); }); }); });   // дальше по курсу «вспомнить» просят только то, что учили
K.ROUTE.slice(21).forEach(T => { const bk = B[T.id], bad = x => need(lineT(x), DROP2).length || [x.a, x.b].some(y => DROP2.has(nk([].concat(y || '')[0])));
  Object.values(bk).forEach(G => { if (!/^[STP]$/.test(G.k)) return; const l = G.l.filter(x => !bad(x)); if (l.length >= (G.k === 'P' ? 3 : 1)) G.l = l; });
  T.les.forEach(L => { L.s = L.s.map(s => s.list ? { ...s, list: s.list.filter(w => !DROP2.has(nk(w[0]))) } : s.form === 'sort' ? { ...s, items: s.items.filter(([w]) => !DROP2.has(nk(w))) } : s).filter(s => !s.list || s.list.length); });
  T.words = T.words.filter(w => !DROP2.has(nk(w[0]))); });
/* 3. задания с необязательными словами ждут, пока слово не выучат */
K.pool = [...(K.pool || []), ...OPT.keys()];
const mk = K.make, qt = q => q.t === 'match' ? '' : [q.q, q.full, [].concat(q.a || []).slice(0, 1), q.toks && q.toks.join(' ')].filter(x => typeof x === 'string' || Array.isArray(x)).join(' ');
K.make = (g, n, o) => { const sk = o && o.skip; if (!sk || !sk.size) return mk(g, n, o); const wait = new Set([...sk].map(nk).filter(x => hard.has(x))); if (!wait.size) return mk(g, n, o);
  const out = [], have = new Set(), late = []; for (let i = 0; i < 4 && out.length < n; i++) for (const q of mk(g, n * 2, o)) { const k = q.t === 'match' ? 'm' + JSON.stringify(q.g) : (q.ru || q.q) + '|' + q.a[0]; if (have.has(k)) continue; have.add(k); (need(qt(q), wait).length ? late : out).push(q); }
  return out.length >= Math.min(5, n) ? out.slice(0, n) : [...out, ...late].slice(0, Math.min(5, n)); };
const nt = K.note; K.note = (st, o) => { const parts = nt(st, o), sk = o && o.skip; if (!sk || !sk.size || st.copy) return parts; const wait = new Set([...sk].map(nk).filter(x => hard.has(x))); return parts.map(p => { const it = p.items.filter(x => !need([x.q, x.a].join(' '), wait).length); return it.length ? { ...p, items: it } : null; }).filter(Boolean); };
const lw = K.lesWords; if (lw) K.lesWords = (id, l) => { const L = K.themes[id].les[l]; return L.s.some(s => s.opt && s.list) ? L.s.flatMap(s => s.list || []) : lw(id, l).filter(w => !OPT.has(nk(w[0]))); };
/* 4. в главах необязательные слова получают подсказку по нажатию */
let gl = 0; const multi = [...hard.keys()].filter(h => tok(h).length > 1);
const many = (t, done) => t.split(/(<span class="lgw"[\s\S]*?<\/span>|<[^>]+>)/).map(p => { if (p[0] === '<') return p; for (const h of multi) { const v = nk(p), i = done.has(h) ? -1 : v.indexOf(h); if (i >= 0) { done.add(h); gl++; return `${v.slice(0, i)}<span class="lgw" data-act="kGloss" data-g="${String(OPT.get(h)[1]).replace(/"/g, '&quot;')}">${h}</span>${v.slice(i + h.length)}`; } } return p; }).join('');
K.ROUTE.slice(ids.indexOf('gen')).forEach(T => T.les.forEach(L => L.s.forEach(s => { if (!s.html || !/class="lread/.test(s.html)) return; const done = new Set();
  s.html = s.html.replace(/(<div class="lread[^>]*>)([\s\S]*?)(<\/div>)/, (_, a, t, z) => a + many(t, done).split(/(<span class="lgw"[\s\S]*?<\/span>|<[^>]+>)/).map(p => p[0] === '<' ? p : p.replace(/[\u0900-\u0963\u200d]+/g, w => { const h = [...hard.keys()].find(x => tok(x).length === 1 && key(x) === key(nk(w))); if (!h || done.has(h)) return w; done.add(h); gl++; return `<span class="lgw" data-act="kGloss" data-g="${String(OPT.get(h)[1]).replace(/"/g, '&quot;')}">${w}</span>`; })).join('') + z); }))); K._.gl = gl;
})();
