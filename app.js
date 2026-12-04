'use strict';
/* Bestiario Maple Classic — By Nilltrom
   Todos los datos salen de data/*.json (generados desde MeowDB / NiaDB y
   maplestory-classic.com). Las tasas son DE REFERENCIA (OSMLib). */
const $ = s => document.querySelector(s);
const fmt = n => n == null ? null : Number(n).toLocaleString('en-US');
const RARITY = {
  'comun':            { es: 'Común',              en: 'Common',        color: '#9e9e9e' },
  'poco-comun':       { es: 'Poco común',         en: 'Uncommon',      color: '#43c465' },
  'raro':             { es: 'Raro',               en: 'Rare',          color: '#3f8cff' },
  'muy-raro':         { es: 'Muy raro',           en: 'Very rare',     color: '#a55eea' },
  'extremadamente-raro': { es: 'Extremadamente raro', en: 'Extremely rare', color: '#f5b301' },
  'sin-confirmar':    { es: 'Sin confirmar',      en: 'Unconfirmed',   color: '#666' },
};
const ELEM = { fire: ['Fuego', 'Fire'], ice: ['Hielo', 'Ice'], lightning: ['Eléctrico', 'Lightning'],
  poison: ['Veneno', 'Poison'], holy: ['Sagrado', 'Holy'], dark: ['Oscuro', 'Dark'] };
const I18N = {
  es: { ribbon: 'Guía de Monstruos', tab_monsters: 'Monstruos', tab_maps: 'Mapas', tab_drops: 'Drops',
    tab_favs: 'Favoritos', search_monster: 'Buscar monstruo, ítem o mapa…', search_map: 'Buscar mapa o región…',
    search_item: 'Buscar ítem… (ej. Ilbi, scroll, potion)', all_regions: 'Todas las regiones',
    all_classes: 'Toda clase', all_levels: 'Todos los niveles', all_cats: 'Todas las categorías',
    sort_level: 'Orden: Nivel', sort_name: 'Orden: Nombre', sort_exp: 'Orden: EXP', sort_hp: 'Orden: HP',
    pick_monster: 'Toca un monstruo para ver su detalle aquí.', back: 'Volver',
    monsters: 'monstruos', maps: 'mapas', items: 'ítems',
    level: 'Nivel', hp: 'HP', mp: 'MP', exp: 'EXP', mesos: 'Mesos', watk: 'W.ATK', matk: 'M.ATK',
    wdef: 'W.DEF', mdef: 'M.DEF', acc: 'Precisión', avoid: 'Evasión',
    unconfirmed: 'Sin confirmar', notavail: 'No disponible',
    src_classic: '✔ Observado en Classic', src_ref: 'Referencia · Maple viejo',
    single_source: 'Stats de una sola fuente (índice de MeowDB), sin segunda confirmación.',
    weak: 'Débil a', immune: 'Inmune a', noelem: 'Sin debilidad elemental registrada',
    tab_d: 'Drops', tab_r: 'Tasa de Drop', tab_i: 'Info',
    col_item: 'Objeto', col_type: 'Tipo', col_rate: 'Tasa (ref.)',
    drop_rate: 'Prob. de drop', scroll_success: 'Éxito del scroll', no_rate: 'sin tasa publicada',
    ref_note: 'Tasas de referencia (OSMLib vía MeowDB): las tasas exactas de Classic no son públicas. La «Prob. de drop» es la probabilidad de que el monstruo suelte el ítem; el «Éxito del scroll» es otra cosa: la probabilidad de que el scroll funcione al usarlo.',
    where: 'Dónde aparece', minimap: 'Así es el mapa', main_map: 'Mapa principal', best_place: 'Mejor lugar', spawns: 'apariciones en el mapa',
    also_here: 'También aparece aquí', respawn: 'Reaparición',
    respawn_map_timer: 'Temporizador del mapa', respawn_window: 'Ventana reportada por canal',
    respawn_note: 'Estimación según reportes de jugadores; no es un dato oficial en tiempo real.',
    timer_title: 'Temporizador de boss (manual)', timer_help: 'Registra la muerte y el canal: la app estima la próxima ventana. Solo funciona con la app abierta.',
    channel: 'Canal', register_kill: 'Registrar muerte ahora', notify: 'Activar aviso',
    window_opens: 'La ventana abre', window_closes: 'y cierra', no_timers: 'Sin temporizadores activos.',
    attrs: 'Atributos', source: 'Fuente', updated: 'Actualizado',
    price_fm: 'Precio FM aprox.', price_npc: 'Precio NPC', no_drops: 'Las fuentes no listan drops para este monstruo.',
    no_maps: 'Sin mapas registrados en las fuentes.', fav: 'Favoritos',
    fav_empty: 'Todavía no tienes favoritos. Toca la estrella ★ en un monstruo, ítem o mapa.',
    dropped_by: 'Lo dropea', best: 'Mejor opción', maps_of: 'Mapas',
    calc_title: '🧮 Calculadora de farmeo', calc_help: 'Elige un ítem en la búsqueda de arriba para cargar su probabilidad. Las probabilidades son de referencia: la calculadora estima, nunca garantiza un drop.',
    calc_item: 'Ítem · Monstruo', calc_kpm: 'Muertes/min', calc_hours: 'Horas', calc_go: 'Calcular',
    chance_after: 'Probabilidad de al menos 1 drop en la sesión', avg_kills: 'Muertes promedio para 1 drop',
    kills_session: 'Muertes en la sesión', exp_hour: 'EXP/hora', value_hour: 'Valor esperado de drops/hora (FM)',
    admin_title: '⚙️ Datos de la app (local)', admin_help: 'Exporta o importa los datos del bestiario en este dispositivo. El panel de administración con servidor y cuentas llega en una fase posterior; esto es la edición local honesta: lo importado se guarda solo en tu navegador.',
    exp_json: 'Exportar JSON', exp_csv: 'Exportar CSV (drops)', imp_json: 'Importar JSON', reset_data: 'Restaurar datos originales',
    foot_fan: 'Proyecto independiente de un fan, sin afiliación con Nexon. MapleStory es marca de Nexon.',
    foot_src: 'Fuentes: MeowDB / NiaDB y maplestory-classic.com. Las tasas de drop son de referencia (OSMLib): las tasas exactas de Classic no son públicas.',
    sort_drops: 'Ordenar drops', by_price: 'Precio', by_rarity: 'Rareza', by_name: 'Nombre', by_prob: 'Probabilidad',
    lvl_range: 'Niveles', boss_here: '⚠ Boss en este mapa', connected: 'Mapas conectados', howto: 'Cómo llegar',
    class_normal: 'Normal', class_especial: 'Especial', class_boss: 'Boss',
    sort_rate: 'Tasa', kills_for: 'muertes para', of: 'de',
  },
  en: { ribbon: 'Monster Guide', tab_monsters: 'Monsters', tab_maps: 'Maps', tab_drops: 'Drops',
    tab_favs: 'Favorites', search_monster: 'Search monster, item or map…', search_map: 'Search map or region…',
    search_item: 'Search item… (e.g. Ilbi, scroll, potion)', all_regions: 'All regions',
    all_classes: 'All classes', all_levels: 'All levels', all_cats: 'All categories',
    sort_level: 'Sort: Level', sort_name: 'Sort: Name', sort_exp: 'Sort: EXP', sort_hp: 'Sort: HP',
    pick_monster: 'Tap a monster to see its detail here.', back: 'Back',
    monsters: 'monsters', maps: 'maps', items: 'items',
    level: 'Level', hp: 'HP', mp: 'MP', exp: 'EXP', mesos: 'Mesos', watk: 'W.ATK', matk: 'M.ATK',
    wdef: 'W.DEF', mdef: 'M.DEF', acc: 'Accuracy', avoid: 'Avoidability',
    unconfirmed: 'Unconfirmed', notavail: 'Not available',
    src_classic: '✔ Seen in Classic', src_ref: 'Reference · old Maple',
    single_source: 'Single-source stats (MeowDB index), no second confirmation.',
    weak: 'Weak to', immune: 'Immune to', noelem: 'No elemental weakness recorded',
    tab_d: 'Drops', tab_r: 'Drop Rate', tab_i: 'Info',
    col_item: 'Item', col_type: 'Type', col_rate: 'Rate (ref.)',
    drop_rate: 'Drop chance', scroll_success: 'Scroll success', no_rate: 'no published rate',
    ref_note: 'Reference rates (OSMLib via MeowDB): exact Classic rates are not public. "Drop chance" is the probability the monster drops the item; "Scroll success" is different: the chance the scroll works when used.',
    where: 'Where it appears', minimap: 'Map layout', main_map: 'Main map', best_place: 'Best place', spawns: 'spawns on this map',
    also_here: 'Also found here', respawn: 'Respawn',
    respawn_map_timer: 'Map timer', respawn_window: 'Reported window per channel',
    respawn_note: 'Estimate from player reports; not official real-time data.',
    timer_title: 'Boss timer (manual)', timer_help: 'Log the kill and channel: the app estimates the next window. Only works while the app is open.',
    channel: 'Channel', register_kill: 'Log kill now', notify: 'Enable alert',
    window_opens: 'Window opens', window_closes: 'and closes', no_timers: 'No active timers.',
    attrs: 'Attributes', source: 'Source', updated: 'Updated',
    price_fm: 'Approx. FM price', price_npc: 'NPC price', no_drops: 'Sources list no drops for this monster.',
    no_maps: 'No maps recorded in the sources.', fav: 'Favorites',
    fav_empty: 'No favorites yet. Tap the ★ star on a monster, item or map.',
    dropped_by: 'Dropped by', best: 'Best option', maps_of: 'Maps',
    calc_title: '🧮 Farming calculator', calc_help: 'Pick an item in the search above to load its probability. Probabilities are reference rates: the calculator estimates, it never guarantees a drop.',
    calc_item: 'Item · Monster', calc_kpm: 'Kills/min', calc_hours: 'Hours', calc_go: 'Calculate',
    chance_after: 'Chance of at least 1 drop in the session', avg_kills: 'Average kills for 1 drop',
    kills_session: 'Kills in session', exp_hour: 'EXP/hour', value_hour: 'Expected drop value/hour (FM)',
    admin_title: '⚙️ App data (local)', admin_help: 'Export or import the bestiary data on this device. A server admin panel with accounts comes in a later phase; this is the honest local edition: imports are stored only in your browser.',
    exp_json: 'Export JSON', exp_csv: 'Export CSV (drops)', imp_json: 'Import JSON', reset_data: 'Restore original data',
    foot_fan: 'Independent fan project, not affiliated with Nexon. MapleStory is a trademark of Nexon.',
    foot_src: 'Sources: MeowDB / NiaDB and maplestory-classic.com. Drop rates are reference rates (OSMLib): exact Classic rates are not public.',
    sort_drops: 'Sort drops', by_price: 'Price', by_rarity: 'Rarity', by_name: 'Name', by_prob: 'Probability',
    lvl_range: 'Levels', boss_here: '⚠ Boss on this map', connected: 'Connected maps', howto: 'How to get there',
    class_normal: 'Normal', class_especial: 'Special', class_boss: 'Boss',
    sort_rate: 'Rate', kills_for: 'kills for', of: 'of',
  }
};
let LANG = localStorage.getItem('bestiario_lang') || 'es';
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.es[k] || k;
function applyI18n() {
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll('[data-i-ph]').forEach(el => { el.placeholder = t(el.dataset.iPh); });
  $('#langBtn').textContent = LANG === 'es' ? 'EN' : 'ES';
  document.documentElement.lang = LANG;
}

/* ---------------- Estado y datos ---------------- */
let DB = null; // {monsters, items, drops, maps, monsterMaps, regions, sources}
const byId = (arr, id) => arr.find(x => x.id === id);
const favs = JSON.parse(localStorage.getItem('bestiario_favs') || '{"monsters":[],"items":[],"maps":[]}');
const saveFavs = () => localStorage.setItem('bestiario_favs', JSON.stringify(favs));
const isFav = (kind, key) => favs[kind].includes(key);
function toggleFav(kind, key) {
  const a = favs[kind];
  const i = a.indexOf(key);
  if (i >= 0) a.splice(i, 1); else a.push(key);
  saveFavs();
}
let timers = JSON.parse(localStorage.getItem('bestiario_timers') || '[]');
const saveTimers = () => localStorage.setItem('bestiario_timers', JSON.stringify(timers));

async function loadData() {
  const over = localStorage.getItem('bestiario_override');
  if (over) { try { DB = JSON.parse(over); return; } catch (e) { /* sigue con fetch */ } }
  const get = f => fetch('data/' + f).then(r => r.json());
  const [monsters, items, drops, maps, monsterMaps, regions, sources, locations] = await Promise.all([
    get('monsters.json'), get('items.json'), get('monster_drops.json'),
    get('maps.json'), get('monster_maps.json'), get('regions.json'), get('sources.json'),
    get('locations.json').catch(() => ({}))]);
  DB = { monsters, items, drops, maps, monsterMaps, regions, sources, locations };
}
const dropsOf = mid => DB.drops.filter(d => d.monster_id === mid);
const itemByName = name => DB.items.find(i => i.name === name);
const mapsOf = mid => DB.monsterMaps.filter(x => x.monster_id === mid);
/* Mejor lugar: si hay conteo de apariciones (datos de ubicaciones de Maple
   Precios), gana el mapa con más apariciones; si no, el primer mapa de la
   lista de las fuentes. La ruta solo se muestra cuando corresponde a ese mapa. */
function bestMapOf(m) {
  const rows = mapsOf(m.id);
  if (!rows.length) return null;
  const loc = (DB.locations || {})[m.name];
  if (loc && Array.isArray(loc.maps) && loc.maps.length) {
    const byName = {};
    for (const lm of loc.maps) byName[lm.map] = lm.spawns;
    const withSpawns = rows.filter(r => byName[r.map_name] != null)
      .sort((a, b) => byName[b.map_name] - byName[a.map_name]);
    if (withSpawns.length) {
      const top = withSpawns[0];
      const route = loc.route && loc.route.includes(top.map_name) ? loc.route : null;
      return { row: top, spawns: byName[top.map_name], route };
    }
  }
  return { row: rows[0], spawns: null, route: null };
}
const monstersInMap = mapId => DB.monsterMaps.filter(x => x.map_id === mapId)
  .map(x => byId(DB.monsters, x.monster_id)).filter(Boolean);

/* ---------------- Vista Monstruos ---------------- */
let selMonster = null, detailTab = 'drops', dropSort = 'prob';
function monsterRegions(m) {
  const regs = new Set(mapsOf(m.id).map(x => x.region).filter(Boolean));
  return [...regs];
}
function renderMonsters() {
  const q = $('#mq').value.trim().toLowerCase();
  const reg = $('#mregion').value, cls = $('#mclass').value;
  const [lo, hi] = $('#mlevel').value.split('-').map(Number);
  const sort = $('#msort').value;
  let list = DB.monsters.filter(m => {
    if (m.level < lo || m.level > hi) return false;
    if (cls && m.class !== cls) return false;
    if (reg && !monsterRegions(m).includes(reg)) return false;
    if (q) {
      const inName = m.name.toLowerCase().includes(q);
      const inItem = dropsOf(m.id).some(d => d.item.toLowerCase().includes(q));
      const inMap = mapsOf(m.id).some(x => x.map_name.toLowerCase().includes(q));
      if (!inName && !inItem && !inMap) return false;
    }
    return true;
  });
  list.sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name)
    : sort === 'exp' ? (b.exp || 0) - (a.exp || 0)
    : sort === 'hp' ? (b.hp || 0) - (a.hp || 0)
    : (a.level - b.level || a.name.localeCompare(b.name)));
  $('#mcount').textContent = list.length + ' ' + t('monsters');
  $('#mlist').innerHTML = list.map(m => `
    <button class="mrow ${selMonster === m.id ? 'sel' : ''}" data-mid="${m.id}">
      <img loading="lazy" referrerpolicy="no-referrer" src="${m.sprite}" alt="${m.name}"
           onerror="this.style.visibility='hidden'">
      <span><span class="nm">${m.name}</span><br><span class="lv">Lv. ${m.level} · HP ${fmt(m.hp)} · EXP ${fmt(m.exp) ?? '—'}</span></span>
      <span class="cls ${m.class}">${t('class_' + m.class)}</span><span class="chev">›</span>
    </button>`).join('') || `<div class="empty">—</div>`;
}
function elemText(m) {
  if (!m.element) return t('noelem');
  if (m.element.weak) return '⚡ ' + t('weak') + ': ' + (ELEM[m.element.weak] || [m.element.weak])[LANG === 'en' ? 1 : 0];
  if (m.element.immune) return '🛡️ ' + t('immune') + ': ' + (ELEM[m.element.immune] || [m.element.immune])[LANG === 'en' ? 1 : 0];
  return t('noelem');
}
function dropRow(d, m) {
  const it = itemByName(d.item) || {};
  const rar = RARITY[d.rarity] || RARITY['sin-confirmar'];
  const rate = d.rate_ref != null
    ? `<span class="rate">≈ ${d.rate_ref}%<small>${t('drop_rate')}${d.rate_label ? ' · ≈ ' + (LANG === 'es' ? d.rate_label.replace('1 in', '1 de cada') : d.rate_label) : ''}</small></span>`
    : `<span class="rate" style="color:#8a97bd">${t('unconfirmed')}<small>${t('no_rate')}</small></span>`;
  const scroll = it.category === 'Scrolls'
    ? `<small style="display:block;color:#5a6c9e">${t('scroll_success')}: ${it.scroll_success != null ? it.scroll_success + '%' : t('unconfirmed')}</small>` : '';
  const fm = it.fm && it.fm.median ? `<small style="display:block;color:#5a6c9e">${t('price_fm')}: ${fmt(it.fm.median)}</small>` : '';
  const srcb = d.source === 'maplestory-classic.com'
    ? `<span class="srcb ok">${t('src_classic')}</span>`
    : `<span class="srcb ref">${t('src_ref')}</span>`;
  return `<tr>
    <td>${it.icon ? `<img loading="lazy" referrerpolicy="no-referrer" src="${it.icon}" alt="" onerror="this.style.display='none'">` : ''}<b>${d.item}</b>${srcb}${scroll}${fm}</td>
    <td><span class="rdot" style="background:${rar.color}"></span>${it.category || '—'}<small style="display:block;color:#5a6c9e">${rar[LANG]}</small></td>
    <td>${rate}</td></tr>`;
}
function sortedDrops(m) {
  const ds = dropsOf(m.id).slice();
  const price = d => { const it = itemByName(d.item); return it && it.fm && it.fm.median || 0; };
  const rord = { 'extremadamente-raro': 0, 'muy-raro': 1, 'raro': 2, 'poco-comun': 3, 'comun': 4, 'sin-confirmar': 5 };
  if (dropSort === 'price') ds.sort((a, b) => price(b) - price(a));
  else if (dropSort === 'rarity') ds.sort((a, b) => rord[a.rarity] - rord[b.rarity]);
  else if (dropSort === 'name') ds.sort((a, b) => a.item.localeCompare(b.item));
  else ds.sort((a, b) => (b.rate_ref ?? -1) - (a.rate_ref ?? -1));
  return ds;
}
function detailHTML(m) {
  const fav = isFav('monsters', m.id);
  const maps = mapsOf(m.id);
  const best = bestMapOf(m);
  const ds = sortedDrops(m);
  let body = '';
  if (detailTab === 'drops') {
    body = ds.length ? `
      <div style="margin-bottom:8px"><label class="small mut">${t('sort_drops')}:
        <select class="sortsel" id="dsort">
          <option value="prob" ${dropSort === 'prob' ? 'selected' : ''}>${t('by_prob')}</option>
          <option value="price" ${dropSort === 'price' ? 'selected' : ''}>${t('by_price')}</option>
          <option value="rarity" ${dropSort === 'rarity' ? 'selected' : ''}>${t('by_rarity')}</option>
          <option value="name" ${dropSort === 'name' ? 'selected' : ''}>${t('by_name')}</option>
        </select></label></div>
      <table class="drops"><thead><tr><th>${t('col_item')}</th><th>${t('col_type')}</th><th>${t('col_rate')}</th></tr></thead>
      <tbody>${ds.map(d => dropRow(d, m)).join('')}</tbody></table>
      <div class="note">⚠️ ${t('ref_note')}</div>`
      : `<p class="mut">${t('no_drops')}</p>`;
  } else if (detailTab === 'rates') {
    const withRate = ds.filter(d => d.rate_ref != null);
    body = withRate.length ? withRate.map(d => {
      const pct = Math.min(100, Math.max(1.2, Math.log10(d.rate_ref + 0.01) * 25 + 50));
      return `<div style="margin-bottom:11px"><b>${d.item}</b>
        <span class="rate" style="float:right">≈ ${d.rate_ref}%</span>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <span class="small mut">≈ ${Math.ceil(100 / d.rate_ref)} ${t('kills_for')} 1</span></div>`;
    }).join('') + `<div class="note">⚠️ ${t('ref_note')}</div>`
      : `<p class="mut">${t('no_drops')}</p>`;
  } else {
    const resp = m.respawn && (m.respawn.window || m.respawn.map_timer_min) ? `
      <h4>⏱️ ${t('respawn')}</h4>
      ${m.respawn.map_timer_min ? `<p>${t('respawn_map_timer')}: <b>${m.respawn.map_timer_min} min</b></p>` : ''}
      ${m.respawn.window ? `<p>${t('respawn_window')}: <b>${m.respawn.window[0]}–${m.respawn.window[1]} min</b></p>` : ''}
      <p class="small mut">${t('respawn_note')}</p>${bossTimerHTML(m)}` : '';
    const others = best ? monstersInMap(best.row.map_id).filter(x => x.id !== m.id) : [];
    const bestBlock = best ? `
      <h4>⭐ ${t('best_place')}</h4>
      <button class="maplink" data-map="${best.row.map_id}" style="border:2px solid var(--gold, #f5b301)">
          <span>🗺️ <b>${best.row.map_name}</b></span><small>${best.row.region || ''}</small></button>
      <p style="margin:6px 0">🎯 <b>${t('exp')}: ${fmt(m.exp) ?? t('unconfirmed')}</b> · Lv. ${m.level}${best.spawns != null ? ` · 🐾 ${best.spawns} ${t('spawns')}` : ''}</p>
      ${best.route ? `<p>🚶 <b>${t('howto')}:</b> ${best.route}</p>` : ''}
      ${others.length ? `<p class="small mut">${t('also_here')}: ${others.slice(0, 6).map(x => x.name).join(', ')}${others.length > 6 ? '…' : ''}</p>` : ''}` : '';
    body = `
      ${bestBlock}
      <h4>📍 ${t('where')}</h4>
      ${maps.length ? maps.map(x => `<button class="maplink" data-map="${x.map_id}">
          <span>🗺️ ${x.map_name}${best && x.map_id === best.row.map_id ? ' ⭐' : ''}</span><small>${x.region || ''}${best && x.map_id === best.row.map_id ? ' · ' + t('best_place') : ''}</small></button>`).join('')
        : `<p class="mut">${t('no_maps')}</p>`}
      ${resp}
      ${m.attributes && m.attributes.length ? `<h4>✨ ${t('attrs')}</h4>` +
        m.attributes.map(a => `<span class="tag">${a}</span>`).join('') : ''}
      ${m.single_source ? `<p class="small" style="color:#f5b301">⚠️ ${t('single_source')}</p>` : ''}
      <p class="small mut" style="margin-top:14px">${t('source')}: ${m.source} · ${t('updated')}: ${m.updated_at}</p>`;
  }
  return `<div class="dcard">
    <div class="dhero">
      <img class="big" referrerpolicy="no-referrer" src="${m.sprite}" alt="${m.name}">
      <div><h3>${m.name}<span class="lvbadge">Lv. ${m.level}</span></h3>
      <div class="elemline">${elemText(m)}</div>
      <div class="small mut">${t('class_' + m.class)}${best ? ' · ⭐ ' + t('best_place') + ': ' + best.row.map_name : ''}</div></div>
      <button class="favbtn ${fav ? 'on' : ''}" data-favmob="${m.id}" title="★">★</button>
    </div>
    <div class="statgrid">
      <div class="stat"><b>${fmt(m.hp)}</b><span>${t('hp')}</span></div>
      <div class="stat"><b>${fmt(m.mp) ?? t('unconfirmed')}</b><span>${t('mp')}</span></div>
      <div class="stat"><b>${fmt(m.exp) ?? t('unconfirmed')}</b><span>${t('exp')}</span></div>
      <div class="stat"><b>${m.mesos ? fmt(m.mesos[0]) + '–' + fmt(m.mesos[1]) : t('unconfirmed')}</b><span>${t('mesos')}</span></div>
      <div class="stat"><b>${fmt(m.watk) ?? '—'}</b><span>${t('watk')}</span></div>
      <div class="stat"><b>${fmt(m.matk) ?? '—'}</b><span>${t('matk')}</span></div>
      <div class="stat"><b>${fmt(m.wdef) ?? '—'}</b><span>${t('wdef')}</span></div>
      <div class="stat"><b>${fmt(m.mdef) ?? '—'}</b><span>${t('mdef')}</span></div>
    </div>
    <div class="dtabs">
      <button data-dtab="drops" class="${detailTab === 'drops' ? 'on' : ''}">🎁 ${t('tab_d')}</button>
      <button data-dtab="rates" class="${detailTab === 'rates' ? 'on' : ''}">📊 ${t('tab_r')}</button>
      <button data-dtab="info" class="${detailTab === 'info' ? 'on' : ''}">ℹ️ ${t('tab_i')}</button>
    </div>
    <div>${body}</div>
  </div>`;
}
function openMonster(id) {
  selMonster = id;
  const m = byId(DB.monsters, id);
  if (!m) return;
  renderMonsters();
  if (window.matchMedia('(min-width: 900px)').matches) {
    $('#detailPanel').innerHTML = detailHTML(m);
    bindDetail($('#detailPanel'), m);
  } else {
    $('#ovTitle').textContent = m.name;
    $('#ovBody').innerHTML = detailHTML(m);
    $('#overlay').classList.add('open');
    bindDetail($('#ovBody'), m);
  }
}
function bindDetail(root, m) {
  root.querySelectorAll('[data-dtab]').forEach(b => b.addEventListener('click', () => {
    detailTab = b.dataset.dtab; openMonster(m.id);
  }));
  const favBtn = root.querySelector('[data-favmob]');
  if (favBtn) favBtn.addEventListener('click', () => { toggleFav('monsters', m.id); openMonster(m.id); renderFavs(); });
  const ds = root.querySelector('#dsort');
  if (ds) ds.addEventListener('change', () => { dropSort = ds.value; openMonster(m.id); });
  root.querySelectorAll('[data-map]').forEach(b => b.addEventListener('click', () => openMap(b.dataset.map)));
  bindTimer(root, m);
}

/* ---------------- Temporizador de bosses ---------------- */
function bossTimerHTML(m) {
  if (m.class !== 'boss' || !m.respawn || !m.respawn.window) return '';
  const mine = timers.filter(x => x.monster_id === m.id);
  const rows = mine.map((x, i) => {
    const open = new Date(x.killed_at + m.respawn.window[0] * 60000);
    const close = new Date(x.killed_at + m.respawn.window[1] * 60000);
    const now = Date.now();
    const state = now < open ? `⏳ ${t('window_opens')} ${open.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      : now <= close ? `<span class="win">🟢 ${t('window_opens')} — ¡${t('window_closes')} ${close.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}!</span>`
      : `⚪ ${t('window_closes')} ${close.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    return `<div class="timerow"><span>CH ${x.channel}</span><span>${state}</span>
      <button class="btn ghost" data-deltimer="${timers.indexOf(x)}" style="padding:4px 9px">✕</button></div>`;
  }).join('');
  return `<h4>⏰ ${t('timer_title')}</h4><p class="small mut">${t('timer_help')}</p>
    <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-bottom:8px">
      <label class="small">${t('channel')}: <input type="number" class="tchan" value="1" min="1" max="40" style="width:64px"></label>
      <button class="btn tkill">${t('register_kill')}</button>
      <button class="btn ghost tnotify">${t('notify')}</button>
    </div>${rows || `<p class="small mut">${t('no_timers')}</p>`}`;
}
function bindTimer(root, m) {
  const kill = root.querySelector('.tkill');
  if (!kill) return;
  kill.addEventListener('click', () => {
    const ch = parseInt(root.querySelector('.tchan').value || '1', 10);
    timers.push({ monster_id: m.id, channel: ch, killed_at: Date.now(), notified: false });
    saveTimers(); openMonster(m.id);
  });
  const nt = root.querySelector('.tnotify');
  if (nt) nt.addEventListener('click', async () => {
    if ('Notification' in window) { await Notification.requestPermission(); nt.textContent = '🔔 ' + (Notification.permission === 'granted' ? 'OK' : Notification.permission); }
  });
  root.querySelectorAll('[data-deltimer]').forEach(b => b.addEventListener('click', () => {
    timers.splice(+b.dataset.deltimer, 1); saveTimers(); openMonster(m.id);
  }));
}
setInterval(() => {
  if (!DB || !('Notification' in window) || Notification.permission !== 'granted') return;
  let changed = false;
  for (const x of timers) {
    const m = byId(DB.monsters, x.monster_id);
    if (!m || !m.respawn || !m.respawn.window || x.notified) continue;
    const open = x.killed_at + m.respawn.window[0] * 60000;
    if (Date.now() >= open && Date.now() <= x.killed_at + m.respawn.window[1] * 60000) {
      new Notification('🍄 ' + m.name + ' — CH ' + x.channel, { body: t('window_opens') });
      x.notified = true; changed = true;
    }
  }
  if (changed) saveTimers();
}, 30000);

/* ---------------- Vista Mapas ---------------- */
function renderMaps() {
  const q = $('#mapq').value.trim().toLowerCase();
  const reg = $('#mapregion').value;
  const list = DB.maps.filter(mp =>
    (!reg || mp.region === reg) &&
    (!q || mp.name.toLowerCase().includes(q) || (mp.region || '').toLowerCase().includes(q)));
  $('#mapcount').textContent = list.length + ' ' + t('maps');
  $('#mapgrid').innerHTML = list.map(mp => `
    <div class="mapcard" data-mapcard="${mp.id}">
      <img class="mapthumb" loading="lazy" referrerpolicy="no-referrer" src="https://meowdb.com/msclassic/maps/minimaps/${mp.id}.png" alt="" onerror="this.remove()">
      <span class="rg">${mp.region || ''}</span><b>${mp.name}</b>
      <div class="mt">👾 ${mp.monsters.length} ${t('monsters')}<br>
      🎚️ ${t('lvl_range')}: ${mp.level_range ? mp.level_range[0] + '–' + mp.level_range[1] : '—'}
      ${mp.has_boss ? `<br><span class="bossflag">${t('boss_here')}</span>` : ''}</div>
    </div>`).join('') || `<div class="empty">—</div>`;
}
function openMap(mapId) {
  const mp = DB.maps.find(x => x.id === mapId);
  if (!mp) return;
  const mons = monstersInMap(mapId).sort((a, b) => a.level - b.level);
  const fav = isFav('maps', mapId);
  const html = `<div class="dcard">
    <div style="display:flex; align-items:flex-start; gap:8px">
      <div><span class="rg" style="color:var(--sky); font-weight:700">${mp.region || ''}</span>
      <h3 style="margin:2px 0">${mp.name}</h3>
      <div class="small mut">${t('lvl_range')}: ${mp.level_range ? mp.level_range[0] + '–' + mp.level_range[1] : '—'} · ${mons.length} ${t('monsters')}</div></div>
      <button class="favbtn ${fav ? 'on' : ''}" id="mapFav" style="margin-left:auto">★</button>
    </div>
    <h4>🗺️ ${t('minimap')}</h4>
    <img class="mapimg" loading="lazy" referrerpolicy="no-referrer" src="https://meowdb.com/msclassic/maps/minimaps/${mp.id}.png" alt="${mp.name}" onerror="this.previousElementSibling.remove(); this.remove()">
    <h4>👾 ${t('monsters')}</h4>
    ${mons.map(m => `<button class="maplink" data-openmob="${m.id}">
      <span><img loading="lazy" referrerpolicy="no-referrer" src="${m.sprite}" alt="" style="width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:8px" onerror="this.style.display='none'">${m.name}</span>
      <small>Lv. ${m.level}</small></button>`).join('')}
    <h4>🧭 ${t('connected')}</h4><p class="mut">${mp.connected || t('notavail')}</p>
    <h4>🚶 ${t('howto')}</h4><p class="mut">${mp.how_to_get || t('notavail')}</p>
    <p class="small mut">${t('source')}: ${mp.source} · ${t('updated')}: ${mp.updated_at}</p>
  </div>`;
  $('#ovTitle').textContent = mp.name;
  $('#ovBody').innerHTML = html;
  $('#overlay').classList.add('open');
  $('#mapFav').addEventListener('click', () => { toggleFav('maps', mapId); openMap(mapId); renderFavs(); });
  $('#ovBody').querySelectorAll('[data-openmob]').forEach(b =>
    b.addEventListener('click', () => { $('#overlay').classList.remove('open'); openMonster(+b.dataset.openmob); }));
}

/* ---------------- Vista Drops (inversa) + calculadora ---------------- */
function renderItems() {
  const q = $('#iq').value.trim().toLowerCase();
  const cat = $('#icat').value;
  const list = DB.items.filter(it =>
    (!cat || it.category === cat) &&
    (!q || it.name.toLowerCase().includes(q)));
  $('#icount').textContent = list.length + ' ' + t('items');
  $('#iresults').innerHTML = list.slice(0, 120).map(it => `
    <button class="maplink" data-item="${it.name.replace(/"/g, '&quot;')}">
      <span>${it.icon ? `<img loading="lazy" referrerpolicy="no-referrer" src="${it.icon}" alt="" style="width:27px;height:27px;object-fit:contain;vertical-align:middle;margin-right:8px" onerror="this.style.display='none'">` : ''}${it.name}</span>
      <small>${it.category}${it.fm && it.fm.median ? ' · FM ≈ ' + fmt(it.fm.median) : ''}</small>
    </button>`).join('') || `<div class="empty">—</div>`;
  $('#iresults').querySelectorAll('[data-item]').forEach(b =>
    b.addEventListener('click', () => openItem(b.dataset.item)));
}
function openItem(name) {
  const it = itemByName(name);
  if (!it) return;
  const ds = DB.drops.filter(d => d.item === name)
    .sort((a, b) => (b.rate_ref ?? -1) - (a.rate_ref ?? -1));
  const fav = isFav('items', name);
  $('#idetail').innerHTML = `<div class="dcard" style="margin-top:12px">
    <div style="display:flex; align-items:center; gap:10px">
      ${it.icon ? `<img referrerpolicy="no-referrer" src="${it.icon}" alt="" style="width:44px;height:44px;object-fit:contain">` : ''}
      <div><h3 style="margin:0">${it.name}</h3>
      <div class="small mut">${it.category}${it.subtype ? ' · ' + it.subtype : ''}</div>
      <div class="small">${t('price_fm')}: <b>${it.fm && it.fm.median ? fmt(it.fm.median) : t('notavail')}</b> ·
      ${t('price_npc')}: <b>${it.npc_price != null ? fmt(it.npc_price) : t('notavail')}</b>
      ${it.category === 'Scrolls' ? ` · ${t('scroll_success')}: <b>${it.scroll_success != null ? it.scroll_success + '%' : t('unconfirmed')}</b>` : ''}</div></div>
      <button class="favbtn ${fav ? 'on' : ''}" id="itemFav" style="margin-left:auto">★</button>
    </div>
    <h4>🎁 ${t('dropped_by')} (${ds.length})</h4>
    ${ds.map((d, i) => { const m = byId(DB.monsters, d.monster_id); if (!m) return '';
      const maps = mapsOf(m.id);
      return `<button class="maplink" data-openmob2="${m.id}">
        <span><img loading="lazy" referrerpolicy="no-referrer" src="${m.sprite}" alt="" style="width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:8px" onerror="this.style.display='none'">${m.name} <small>Lv. ${m.level}</small></span>
        <span class="rate" style="color:${(RARITY[d.rarity] || {}).color || '#fff'}">${d.rate_ref != null ? '≈ ' + d.rate_ref + '%' : t('unconfirmed')}${i === 0 && d.rate_ref != null ? ' ⭐ ' + t('best') : ''}<small style="display:block;color:var(--muted)">${maps.length ? maps[0].map_name : ''}</small></span>
      </button>`; }).join('') || `<p class="mut">${t('no_drops')}</p>`}
    <div class="note">⚠️ ${t('ref_note')}</div>
  </div>`;
  $('#itemFav').addEventListener('click', () => { toggleFav('items', name); openItem(name); renderFavs(); });
  $('#idetail').querySelectorAll('[data-openmob2]').forEach(b =>
    b.addEventListener('click', () => openMonster(+b.dataset.openmob2)));
  fillCalcSelect(name);
}
function fillCalcSelect(preferItem) {
  const sel = $('#calcItem');
  const pairs = [];
  for (const d of DB.drops) {
    if (d.rate_ref == null) continue;
    const m = byId(DB.monsters, d.monster_id);
    if (m) pairs.push({ item: d.item, monster: m, rate: d.rate_ref });
  }
  pairs.sort((a, b) => a.item.localeCompare(b.item) || b.rate - a.rate);
  sel.innerHTML = pairs.map((p, i) =>
    `<option value="${i}" ${preferItem === p.item ? 'selected' : ''}>${p.item} · ${p.monster.name} · ≈${p.rate}%</option>`).join('');
  sel._pairs = pairs;
}
function runCalc() {
  const sel = $('#calcItem');
  const p = (sel._pairs || [])[+sel.value];
  if (!p) return;
  const kpm = Math.max(1, +$('#calcKpm').value || 30);
  const hours = Math.max(0.1, +$('#calcHours').value || 1);
  const kills = Math.floor(kpm * 60 * hours);
  const prob = p.rate / 100;
  const chance = (1 - Math.pow(1 - prob, kills)) * 100;
  const avg = Math.ceil(1 / prob);
  const expH = (p.monster.exp || 0) * kpm * 60;
  let valueH = 0, anyPrice = false;
  for (const d of dropsOf(p.monster.id)) {
    const it = itemByName(d.item);
    if (d.rate_ref != null && it && it.fm && it.fm.median) {
      valueH += (d.rate_ref / 100) * it.fm.median; anyPrice = true;
    }
  }
  valueH *= kpm * 60;
  const out = $('#calcOut');
  out.style.display = 'block';
  out.innerHTML = `
    🎯 <b>${p.item}</b> ← ${p.monster.name} (≈ ${p.rate}%)<br>
    • ${t('kills_session')}: <b>${fmt(kills)}</b><br>
    • ${t('chance_after')}: <b>${chance.toFixed(1)}%</b><br>
    • ${t('avg_kills')}: <b>${fmt(avg)}</b><br>
    • ${t('exp_hour')}: <b>${fmt(expH)}</b><br>
    • ${t('value_hour')}: <b>${anyPrice ? '≈ ' + fmt(Math.round(valueH)) : t('notavail')}</b>
    <div class="note">⚠️ ${t('ref_note')}</div>`;
}

/* ---------------- Favoritos ---------------- */
function renderFavs() {
  const el = $('#favlist');
  const mons = favs.monsters.map(id => byId(DB.monsters, id)).filter(Boolean);
  const its = favs.items.map(n => itemByName(n)).filter(Boolean);
  const mps = favs.maps.map(id => DB.maps.find(x => x.id === id)).filter(Boolean);
  if (!mons.length && !its.length && !mps.length) {
    el.innerHTML = `<div class="empty">⭐ ${t('fav_empty')}</div>`; return;
  }
  el.innerHTML = `
    ${mons.length ? `<h3>👾 ${t('tab_monsters')}</h3>` + mons.map(m => `
      <button class="maplink" data-fmob="${m.id}"><span><img loading="lazy" referrerpolicy="no-referrer" src="${m.sprite}" alt="" style="width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:8px">${m.name}</span><small>Lv. ${m.level}</small></button>`).join('') : ''}
    ${its.length ? `<h3>🎁 ${t('tab_drops')}</h3>` + its.map(it => `
      <button class="maplink" data-fit="${it.name.replace(/"/g, '&quot;')}"><span>${it.icon ? `<img loading="lazy" referrerpolicy="no-referrer" src="${it.icon}" alt="" style="width:26px;height:26px;object-fit:contain;vertical-align:middle;margin-right:8px">` : ''}${it.name}</span><small>${it.category}</small></button>`).join('') : ''}
    ${mps.length ? `<h3>🗺️ ${t('tab_maps')}</h3>` + mps.map(mp => `
      <button class="maplink" data-fmap="${mp.id}"><span>${mp.name}</span><small>${mp.region || ''}</small></button>`).join('') : ''}`;
  el.querySelectorAll('[data-fmob]').forEach(b => b.addEventListener('click', () => { switchView('monsters'); openMonster(+b.dataset.fmob); }));
  el.querySelectorAll('[data-fit]').forEach(b => b.addEventListener('click', () => { switchView('drops'); openItem(b.dataset.fit); }));
  el.querySelectorAll('[data-fmap]').forEach(b => b.addEventListener('click', () => openMap(b.dataset.fmap)));
}

/* ---------------- Admin local ---------------- */
function download(name, content, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function bindAdmin() {
  $('#dataInfo').textContent = DB ? `${DB.monsters.length} ${t('monsters')} · ${DB.items.length} ${t('items')} · ${DB.maps.length} ${t('maps')} · ${DB.sources.generated_at ? DB.sources.generated_at.slice(0, 10) : ''}` : '';
  $('#expJson').onclick = () => download('bestiario-datos.json', JSON.stringify(DB, null, 1), 'application/json');
  $('#expCsv').onclick = () => {
    const rows = [['monster', 'level', 'item', 'category', 'rate_ref_percent', 'rarity', 'source']];
    for (const d of DB.drops) {
      const m = byId(DB.monsters, d.monster_id); const it = itemByName(d.item) || {};
      rows.push([m ? m.name : d.monster_id, m ? m.level : '', d.item, it.category || '',
        d.rate_ref ?? '', d.rarity, d.source]);
    }
    download('bestiario-drops.csv', rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv');
  };
  $('#impFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(txt => {
      try {
        const j = JSON.parse(txt);
        if (!j.monsters || !j.items || !j.drops) throw new Error('formato');
        localStorage.setItem('bestiario_override', txt);
        location.reload();
      } catch (err) { alert('JSON no válido / invalid JSON'); }
    });
  });
  $('#resetData').onclick = () => { localStorage.removeItem('bestiario_override'); location.reload(); };
}

/* ---------------- Navegación e inicio ---------------- */
function switchView(v) {
  document.querySelectorAll('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('on', s.id === 'view-' + v));
  if (v === 'favs') renderFavs();
  window.scrollTo({ top: 0 });
}
document.querySelectorAll('nav.tabs button').forEach(b =>
  b.addEventListener('click', () => switchView(b.dataset.view)));
$('#ovBack').addEventListener('click', () => $('#overlay').classList.remove('open'));
$('#adminBtn').addEventListener('click', () => switchView('favs'));
$('#langBtn').addEventListener('click', () => {
  LANG = LANG === 'es' ? 'en' : 'es';
  localStorage.setItem('bestiario_lang', LANG);
  applyI18n(); renderMonsters(); renderMaps(); renderItems(); renderFavs(); bindAdmin();
  if (selMonster && window.matchMedia('(min-width: 900px)').matches) openMonster(selMonster);
});
['mq', 'mregion', 'mclass', 'mlevel', 'msort'].forEach(id =>
  $('#' + id).addEventListener('input', renderMonsters));
$('#mlist').addEventListener('click', e => {
  const row = e.target.closest('[data-mid]');
  if (row) openMonster(+row.dataset.mid);
});
['mapq', 'mapregion'].forEach(id => $('#' + id).addEventListener('input', renderMaps));
$('#mapgrid').addEventListener('click', e => {
  const c = e.target.closest('[data-mapcard]');
  if (c) openMap(c.dataset.mapcard);
});
['iq', 'icat'].forEach(id => $('#' + id).addEventListener('input', renderItems));
$('#calcBtn').addEventListener('click', runCalc);

(async function init() {
  applyI18n();
  try {
    await loadData();
  } catch (e) {
    $('#mcount').textContent = 'Error cargando datos (data/*.json). Sirve la carpeta con un servidor local o GitHub Pages.';
    return;
  }
  const regs = [...new Set(DB.maps.map(m => m.region).filter(Boolean))].sort();
  for (const sel of ['#mregion', '#mapregion']) {
    const el = $(sel);
    regs.forEach(r => { const o = document.createElement('option'); o.value = r; o.textContent = r; el.appendChild(o); });
  }
  const cats = [...new Set(DB.items.map(i => i.category))].sort();
  cats.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; $('#icat').appendChild(o); });
  renderMonsters(); renderMaps(); renderItems(); fillCalcSelect(); bindAdmin();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
