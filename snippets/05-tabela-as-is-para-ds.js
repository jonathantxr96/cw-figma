// figma_execute (timeout 240000) · converte tabelas montadas à mão ("linha · cabeçalho" + "linha · X")
// em Card/Base (Flush) + Table 2 do DS Chef, já no padrão vigente (pdcw Regra 6, 04/12/2026):
// cabeçalho de colunas Gray 36, DataRow Density 52, células FIXED 44 (52 se o texto quebrar), vão spacing/gap-sm,
// Date / Currency (header Number) / Status / Actions por coluna, sem CTA.
// Título: TEXT 'titulo' logo acima vira Table 2/CardHeader (subtítulo = TEXT 'legenda' logo abaixo). Sem título, sem cabeçalho.
// ACTIONS_SRC: card já convertido de onde clonar a célula de Ações por índice de linha (opcional).
const IDS = [];
const ACTIONS_SRC = null; // ex.: '40008442:171488'
const SORT = false;       // true para usar HeaderCellSort (histórico)
const DATE = '04/12/2026';
const K = { card: '5270c6c0030ffea08aa10604fbda09418fae7da4', ch: '48be9e3bbe7d62bbb22ad1464461955504398e59', hdr: 'c39658fcbe079bfc16e8bfa3c87486e8f380c157', row: 'd321be9318edf49edb5587d8820203d16fec7f05', cell: 'd9f395e3fa6728294d687b0664ca4ef8dc54adc8', hcell: 'd0a5dfafbacb19a8110c2082141efeda513c5709', hsort: 'fa5c147c8b9c905a22f8b28c6c1e69035b773cce' };
const S = {};
for (const k of Object.keys(K)) S[k] = await figma.importComponentSetByKeyAsync(K[k]);
const V = (s, name) => S[s].children.find(c => c.name === name);
const gap = await figma.variables.importVariableByKeyAsync('635e643d00953d5ce40af4954186a77771a184a5');
const pk = (inst, p) => Object.keys(inst.componentProperties).find(k => k.startsWith(p));
const cellOf = t => V('cell', '☰ Type=' + t);
const hcellOf = t => SORT ? V('hsort', '☰ Type=' + t + ', ☰ Mode=None, ◇ State=Rest') : V('hcell', '☰ Type=' + t);
const kindOf = (label, node) => {
  if (node && node.type === 'FRAME' && node.name.indexOf('chip-wrap') === 0) return 'Status';
  if (node && node.type === 'FRAME' && node.name === 'ações') return 'Actions';
  if (/^Data e hora$/.test(label)) return 'Date';
  if (/^Valor/.test(label)) return 'Currency';
  return 'Text';
};
let actSrcRows = null;
if (ACTIONS_SRC) { const a = await figma.getNodeByIdAsync(ACTIONS_SRC); actSrcRows = a.children.find(x => x.name === '⇄ Body').children.slice(1); }
const fit = n => { const t = n.findOne(x => x.type === 'TEXT'); n.layoutSizingVertical = 'FIXED'; n.resize(n.width, t && t.height > 20 ? 52 : 44); };
const report = [];
for (const id of IDS) {
  const orig = await figma.getNodeByIdAsync(id);
  const parent = orig.parent;
  const sibs = parent.children;
  const i0 = sibs.indexOf(orig);
  const titleNode = i0 > 0 && sibs[i0 - 1].type === 'TEXT' && sibs[i0 - 1].name === 'titulo' && sibs[i0 - 1].visible ? sibs[i0 - 1] : null;
  const legNode = titleNode && sibs[i0 + 1] && sibs[i0 + 1].type === 'TEXT' && sibs[i0 + 1].name === 'legenda' ? sibs[i0 + 1] : null;
  const lines = orig.children.filter(c => c.type === 'FRAME' && c.name.indexOf('linha') === 0);
  const head = lines.find(l => l.name.indexOf('cabeçalho') >= 0);
  const rows = lines.filter(l => l !== head);
  const labels = head.children.map(c => c.type === 'TEXT' ? c.characters : '');
  const widths = head.children.map(c => c.width);
  const fillIdx = widths.indexOf(Math.max.apply(null, widths));
  const kinds = labels.map((l, j) => kindOf(l, rows[0].children[j]));
  const card = V('card', '☰ Padding=Flush, ◇ State=Default').createInstance();
  parent.insertChild(i0 + 1, card);
  card.name = orig.name; card.layoutSizingHorizontal = 'FILL';
  card.setProperties({ [pk(card, '❖ Show Header')]: !!titleNode });
  if (titleNode) {
    const hslot = card.children.find(c => c.name === '⇄ Header'); hslot.children.forEach(c => c.remove());
    const ch = V('ch', '◇ State=Rest').createInstance(); hslot.appendChild(ch); ch.name = 'Table 2/CardHeader'; ch.layoutSizingHorizontal = 'FILL';
    const p = { [pk(ch, '✎ Title')]: titleNode.characters, [pk(ch, '❖ Show Subtitle')]: !!legNode, [pk(ch, '❖ Show Actions')]: false };
    if (legNode) p[pk(ch, '✎ Subtitle')] = legNode.characters;
    ch.setProperties(p);
  }
  const body = card.children.find(c => c.name === '⇄ Body'); body.children.forEach(c => c.remove());
  const setW = (n, j) => { if (j === fillIdx) n.layoutSizingHorizontal = 'FILL'; else { n.layoutSizingHorizontal = 'FIXED'; n.resize(widths[j], n.height); } };
  const h = V('hdr', '◇ Fill=Gray').createInstance(); body.appendChild(h); h.layoutSizingHorizontal = 'FILL'; h.name = 'Cabeçalho de colunas';
  h.setProperties({ [pk(h, '❖ Show Selection')]: false });
  const hs = h.children.find(c => c.type === 'SLOT'); hs.children.forEach(c => c.remove()); hs.setBoundVariable('itemSpacing', gap);
  labels.forEach((l, j) => {
    const num = kinds[j] === 'Currency' || kinds[j] === 'Actions';
    const hc = hcellOf(num ? 'Number' : 'Text').createInstance(); hs.appendChild(hc);
    const lab = kinds[j] === 'Actions' ? 'Ações' : l;
    hc.setProperties({ [pk(hc, '✎ Label')]: lab }); hc.name = lab; setW(hc, j);
  });
  rows.forEach((r, ri) => {
    const row = V('row', '◇ Density=52, ◇ State=Rest').createInstance(); body.appendChild(row); row.layoutSizingHorizontal = 'FILL';
    row.name = r.name.replace('linha · ', 'Linha ' + (ri + 1) + ' · ');
    row.setProperties({ [pk(row, '❖ Show Selection')]: false, [pk(row, '❖ Show Divider')]: ri < rows.length - 1 });
    const rs = row.children.find(c => c.type === 'SLOT'); rs.children.forEach(c => c.remove()); rs.setBoundVariable('itemSpacing', gap);
    r.children.forEach((c, j) => {
      const kind = kinds[j]; let n;
      if (kind === 'Actions' && actSrcRows && actSrcRows[ri]) {
        const src = actSrcRows[ri].children.find(x => x.type === 'SLOT').children.find(k => k.variantProperties && k.variantProperties['☰ Type'] === 'Actions');
        n = src.clone(); rs.appendChild(n);
      } else {
        n = cellOf(kind === 'Actions' ? 'Actions' : kind).createInstance(); rs.appendChild(n);
        const txt = c.type === 'TEXT' ? c.characters : (c.findOne ? (c.findOne(x => x.type === 'TEXT') || {}).characters : '');
        if (kind === 'Text') { n.setProperties({ [pk(n, '✎ Text')]: txt }); const t = n.findOne(x => x.type === 'TEXT'); t.textAutoResize = 'HEIGHT'; t.maxLines = 1; t.textTruncation = 'ENDING'; /* 1 linha + Tooltip no hover (Jonathan, 04/12/2026) */ }
        if (kind === 'Date') n.setProperties({ [pk(n, '✎ Date')]: txt });
        if (kind === 'Currency') n.setProperties({ [pk(n, '✎ Amount')]: txt });
        if (kind === 'Status') { const st = n.children[0]; st.setProperties({ [pk(st, '✎ Label')]: txt, [pk(st, '☰ Type')]: 'Brand' }); }
      }
      n.name = labels[j] || 'Ações';
      setW(n, j); fit(n);
    });
  });
  orig.name = '❌ DEPRECATED - ' + orig.name + ' (substituída por ' + card.id + ', ' + DATE + ')'; orig.visible = false;
  [titleNode, legNode].forEach(t => { if (t) { t.name = '❌ DEPRECATED - ' + t.name + ' (no CardHeader de ' + card.id + ', ' + DATE + ')'; t.visible = false; } });
  report.push({ from: id, to: card.id, rows: rows.length, title: titleNode ? titleNode.characters : null, kinds: kinds.join(',') });
}
return report;
