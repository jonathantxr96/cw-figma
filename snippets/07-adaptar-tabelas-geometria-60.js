// figma_execute (timeout 280000) · adapta tabelas Card/Base + Table 2 já convertidas à geometria do DS Chef de 04/12/2026:
// célula 60 (Text 2 Lines 80) com respiro lateral spacing/inset-md-plus (20) dentro da célula, linha sem padding,
// cabeçalho de colunas 44 (HeaderCell HUG), vão 0 entre colunas (o respiro é o da célula), texto de dado em 1 linha com reticências.
// Larguras: cada coluna fixa fica com o que o título pede sem quebrar (texto medido + 40) e, se for número, dinheiro, data,
// etiqueta ou conteúdo próprio, também com o que o maior valor pede (nunca trunca número). Texto livre pode truncar.
// A coluna elástica (FILL) fica com o resto; se não sobrar o mínimo dela, as colunas de texto encolhem até o título.
// Conteúdo próprio no encaixe (frames "célula · ..."): padding lateral 20 pelo mesmo token, altura mínima 60.
// Detalhe recuado (cards de resumo): padding esquerdo spacing/inset-2xl (40).
// ROOT: section onde procurar; FROM/TO: lote por índice (44 cards cabem em 4 lotes de 11).
const ROOT = '40008306:8308';
const FROM = 0, TO = 11;
const PAD = await figma.variables.importVariableByKeyAsync('1cd974284b17ccd7d4bae64506952e365f63f8ad');    // spacing/inset-md-plus 20
const INDENT = await figma.variables.importVariableByKeyAsync('caf3369801a9b1872893517f429e44e84f2c180e'); // spacing/inset-2xl 40
const CELLSET = 'd9f395e3fa6728294d687b0664ca4ef8dc54adc8';
const NUM = /^(Currency|Currency In|Currency Out|Number|Percent|Date|Paid)$/;
const CTRL = /^(Actions|Action|More|Selection|Switch)$/;
const CTRLW = { Actions: 128, Action: 56, More: 56, Selection: 56, Switch: 80 };
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
const probe = figma.createText(); probe.name = 'probe · medida (apagar)'; probe.fontName = { family: 'Inter', style: 'Medium' }; probe.fontSize = 14; probe.textAutoResize = 'WIDTH_AND_HEIGHT';
const measure = s => { probe.characters = s || ' '; return Math.ceil(probe.width); };
const root = await figma.getNodeByIdAsync(ROOT);
const all = root.findAll(n => n.type === 'INSTANCE' && n.children && n.children.some(c => c.name === '⇄ Body')).filter(c => { let p = c; while (p && p !== root) { if (!p.visible) return false; p = p.parent; } return true; });
const typeOf = async n => { if (n.type !== 'INSTANCE') return 'custom'; const m = await n.getMainComponentAsync(); if (!m || !m.parent || m.parent.key !== CELLSET) return 'other'; return m.name.replace('☰ Type=', ''); };
const report = [];
for (const card of all.slice(FROM, TO)) {
  const body = card.children.find(x => x.name === '⇄ Body');
  const rows = body.children.filter(r => r.children && r.children.some(x => x.type === 'SLOT'));
  if (!rows.length) continue;
  const slotOf = r => r.children.find(x => x.type === 'SLOT');
  const hs = slotOf(rows[0]); const dataRows = rows.slice(1);
  rows.forEach(r => { const s = slotOf(r); if (s.boundVariables && s.boundVariables.itemSpacing) s.setBoundVariable('itemSpacing', null); s.itemSpacing = 0; });
  const n = hs.children.length; const rowW = Math.round(hs.width);
  const cols = [];
  const contentW = c => { // largura natural do conteúdo da célula + respiro
    if (c.type !== 'INSTANCE') { const k = c.children.filter(x => x.visible); if (!k.length) return 0; const vert = c.layoutMode === 'VERTICAL' || c.layoutWrap === 'WRAP';
      const inner = vert ? Math.max.apply(null, k.map(x => x.type === 'TEXT' ? measure(x.characters) : x.width)) : k.reduce((a, x) => a + (x.type === 'TEXT' ? measure(x.characters) : x.width), 0) + c.itemSpacing * (k.length - 1); return Math.ceil(inner) + 40; }
    const tx = c.findAll(x => x.type === 'TEXT' && x.visible); return Math.max.apply(null, tx.map(x => measure(x.characters)).concat([0])) + 40; };
  for (let j = 0; j < n; j++) {
    const hc = hs.children[j]; const ht = hc.findOne(x => x.type === 'TEXT');
    const headNeed = measure(ht ? ht.characters : '') + 40;
    let kind = 'text', contentNeed = 0, wraps = false;
    for (const r of dataRows) { const c = slotOf(r).children[j]; if (!c) continue; const t = await typeOf(c);
      if (NUM.test(t)) { kind = 'num'; contentNeed = Math.max(contentNeed, contentW(c)); }
      else if (CTRL.test(t)) { kind = 'ctrl'; const box = c.children[0]; const vis = box && box.children ? box.children.filter(x => x.visible) : []; const w = vis.length ? vis.reduce((a, x) => a + x.width, 0) + (box.itemSpacing || 0) * (vis.length - 1) + 24 : CTRLW[t]; contentNeed = Math.max(contentNeed, Math.ceil(w)); }
      else if (t === 'Status') { if (kind === 'text') kind = 'status'; contentNeed = Math.max(contentNeed, Math.ceil(c.children[0].width) + 40); }
      else if (t === 'custom') { if (kind === 'text') kind = 'custom'; if (c.layoutWrap === 'WRAP') wraps = true; contentNeed = Math.max(contentNeed, contentW(c)); }
      else contentNeed = Math.max(contentNeed, contentW(c));
    }
    cols.push({ j, kind, headNeed, contentNeed, wraps, fill: hc.layoutSizingHorizontal === 'FILL' });
  }
  let el = cols.find(c => c.fill); if (!el) { el = cols.filter(c => c.kind === 'text').sort((a, b) => b.contentNeed - a.contentNeed)[0] || cols[0]; el.fill = true; }
  // texto: prefere o conteúdo (até 240) e pode encolher até o título; a 1ª coluna (identificador) não desce de conteúdo até 200
  cols.forEach(c => { if (c.fill) return;
    if (c.kind === 'text') { c.w = Math.max(c.headNeed, Math.min(c.contentNeed, 240)); c.min = c.j === 0 ? Math.max(c.headNeed, Math.min(c.contentNeed, 200)) : c.headNeed; }
    else if (c.wraps) { c.w = Math.max(c.headNeed, c.contentNeed); c.min = c.headNeed; }
    else { c.w = Math.max(c.headNeed, c.contentNeed); c.min = c.w; } });
  const elMin = Math.max(el.headNeed, el.kind === 'text' || el.wraps ? 144 : el.contentNeed);
  let over = cols.filter(c => !c.fill).reduce((a, c) => a + c.w, 0) + elMin - rowW;
  if (over > 0) { const flex = cols.filter(c => !c.fill && c.w > c.min); let room = flex.reduce((a, c) => a + c.w - c.min, 0); flex.forEach(c => { const cut = Math.min(c.w - c.min, Math.ceil(over * (c.w - c.min) / room)); c.w -= cut; }); over = cols.filter(c => !c.fill).reduce((a, c) => a + c.w, 0) + elMin - rowW; }
  for (const r of rows) { const s = slotOf(r); const isHead = r === rows[0];
    for (const c of cols) { const node = s.children[c.j]; if (!node) continue;
      if (c.fill) node.layoutSizingHorizontal = 'FILL'; else { node.layoutSizingHorizontal = 'FIXED'; node.resize(c.w, node.height); }
      if (isHead) { node.layoutSizingVertical = 'HUG'; continue; }
      const t = await typeOf(node);
      if (t === 'custom') { node.setBoundVariable('paddingLeft', PAD); node.setBoundVariable('paddingRight', PAD); node.layoutSizingVertical = 'HUG'; if (node.height < 60) { node.layoutSizingVertical = 'FIXED'; node.resize(node.width, 60); }
        node.findAll(x => x.type === 'TEXT').forEach(x => { let q = x.parent, nested = false; while (q && q !== node) { if (q.type === 'INSTANCE') nested = true; q = q.parent; } if (!nested) { x.textAutoResize = 'HEIGHT'; x.maxLines = 1; x.textTruncation = 'ENDING'; } });
        continue; }
      if (t === 'other') continue;
      const pl = node.boundVariables && node.boundVariables.paddingLeft;
      if (pl && pl.id !== PAD.id && t !== 'Actions' && t !== 'Action' && t !== 'More' && t !== 'Selection') node.setBoundVariable('paddingLeft', INDENT); // detalhe recuado
      node.layoutSizingVertical = 'FIXED'; node.resize(node.width, t === 'Text 2 Lines' ? 80 : 60);
    } }
  report.push(card.name.slice(0, 28) + ' ' + card.id + ' w' + rowW + ' :: ' + cols.map(c => c.kind[0] + (c.fill ? 'F' : c.w)).join(' ') + (over > 0 ? ' OVER ' + over : ''));
}
probe.remove();
return { total: all.length, report };
