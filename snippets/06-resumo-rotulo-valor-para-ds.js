// figma_execute (timeout 280000) · converte cards de resumo "rótulo = valor" (card-header + linha/detalhe + divisor)
// em Card/Base Flush + Table 2/CardHeader (sem ação) + DataHeaderRow Gray + DataRow 52 + DataTotalRow 52.
// Colunas: rótulo (elástica, Text) e Valor (100 nos cards de 311, para o título da 1ª coluna caber em uma linha; Currency / Currency In se verde / Currency Out se vermelho; header Number).
// A primeira linha depois do divisor vira DataTotalRow. "detalhe · ..." ganha recuo pelo token do respiro da linha.
// COLS: rótulo da 1ª coluna por nome do card (aprovados pelo Jonathan em 04/12/2026).
const IDS = [];
const DATE = '04/12/2026';
const COLS = { 'Valores em dinheiro': 'Movimentação', 'Vendas por forma de pagamento': 'Forma de pagamento', 'Vendas por tipo de pedido': 'Tipo de pedido' };
const K = { card: '5270c6c0030ffea08aa10604fbda09418fae7da4', ch: '48be9e3bbe7d62bbb22ad1464461955504398e59', hdr: 'c39658fcbe079bfc16e8bfa3c87486e8f380c157', row: 'd321be9318edf49edb5587d8820203d16fec7f05', tot: '141bddffa6b942c44b0e3d1407e6797a7ac14311', cell: 'd9f395e3fa6728294d687b0664ca4ef8dc54adc8', hcell: 'd0a5dfafbacb19a8110c2082141efeda513c5709' };
const S = {};
for (const k of Object.keys(K)) S[k] = await figma.importComponentSetByKeyAsync(K[k]);
const V = (s, name) => S[s].children.find(c => c.name === name);
const vByProps = (s, re) => S[s].children.find(c => re.test(c.name));
const gap = await figma.variables.importVariableByKeyAsync('635e643d00953d5ce40af4954186a77771a184a5');
const pk = (inst, p) => Object.keys(inst.componentProperties).find(k => k.startsWith(p));
const VALW = 100;
const kindOfColor = t => { const f = t.fills && t.fills[0] && t.fills[0].color; if (!f) return 'Currency'; if (f.r > 0.7 && f.g < 0.35) return 'Currency Out'; if (f.g > 0.4 && f.r < 0.2) return 'Currency In'; return 'Currency'; };
const collect = (n, out) => {
  for (const c of n.children) {
    if (!c.visible || c.name === 'card-header') continue;
    if (c.type === 'RECTANGLE' && c.name === 'divisor') { out.push({ div: true }); continue; }
    if (c.type === 'FRAME' && (c.name.indexOf('linha · ') === 0 || c.name.indexOf('detalhe · ') === 0)) {
      const ts = c.children.filter(x => x.type === 'TEXT');
      out.push({ label: ts[0].characters, value: ts[1].characters, kind: kindOfColor(ts[1]), detail: c.name.indexOf('detalhe') === 0, name: c.name });
      continue;
    }
    if (c.type === 'FRAME') collect(c, out);
  }
  return out;
};
const fit = n => { const t = n.findOne(x => x.type === 'TEXT'); n.layoutSizingVertical = 'FIXED'; n.resize(n.width, t && t.height > 20 ? 52 : 44); };
const report = [];
for (const id of IDS) {
  const orig = await figma.getNodeByIdAsync(id);
  const hdrF = orig.children.find(c => c.name === 'card-header');
  const title = hdrF.children.find(c => c.name === 'titulo').characters;
  const subN = hdrF.children.find(c => c.name === 'subtitulo');
  const items = collect(orig, []);
  const parent = orig.parent;
  const card = V('card', '☰ Padding=Flush, ◇ State=Default').createInstance();
  parent.insertChild(parent.children.indexOf(orig) + 1, card);
  card.name = orig.name; card.layoutSizingHorizontal = 'FILL'; card.layoutSizingVertical = 'FILL';
  card.setProperties({ [pk(card, '❖ Show Header')]: true });
  const hslot = card.children.find(c => c.name === '⇄ Header'); hslot.children.forEach(c => c.remove());
  const ch = V('ch', '◇ State=Rest').createInstance(); hslot.appendChild(ch); ch.name = 'Table 2/CardHeader'; ch.layoutSizingHorizontal = 'FILL';
  const p = { [pk(ch, '✎ Title')]: title, [pk(ch, '❖ Show Subtitle')]: !!subN, [pk(ch, '❖ Show Actions')]: false };
  if (subN) p[pk(ch, '✎ Subtitle')] = subN.characters;
  ch.setProperties(p);
  const body = card.children.find(c => c.name === '⇄ Body'); body.children.forEach(c => c.remove());
  const h = V('hdr', '◇ Fill=Gray').createInstance(); body.appendChild(h); h.layoutSizingHorizontal = 'FILL'; h.name = 'Cabeçalho de colunas';
  h.setProperties({ [pk(h, '❖ Show Selection')]: false });
  const hs = h.children.find(c => c.type === 'SLOT'); hs.children.forEach(c => c.remove()); hs.setBoundVariable('itemSpacing', gap);
  const col1 = COLS[title] ? COLS[title] : 'Descrição';
  const h1 = V('hcell', '☰ Type=Text').createInstance(); hs.appendChild(h1); h1.setProperties({ [pk(h1, '✎ Label')]: col1 }); h1.name = col1; h1.layoutSizingHorizontal = 'FILL';
  const h2 = V('hcell', '☰ Type=Number').createInstance(); hs.appendChild(h2); h2.setProperties({ [pk(h2, '✎ Label')]: 'Valor' }); h2.name = 'Valor'; h2.layoutSizingHorizontal = 'FIXED'; h2.resize(VALW, h2.height);
  const divAt = items.findIndex(x => x.div);
  const lines = items.filter(x => !x.div);
  const totalIdx = divAt >= 0 ? divAt : -1; // index in lines of the first line after the divisor
  const rowsMade = [];
  lines.forEach((it, i) => {
    const isTotal = i === totalIdx;
    const r = isTotal ? vByProps('tot', /Density=52/).createInstance() : V('row', '◇ Density=52, ◇ State=Rest').createInstance();
    body.appendChild(r); r.layoutSizingHorizontal = 'FILL';
    r.name = (isTotal ? 'Total · ' : 'Linha ' + (i + 1) + ' · ') + it.label;
    const sp = { [pk(r, '❖ Show Selection')]: false };
    if (!isTotal) sp[pk(r, '❖ Show Divider')] = i < lines.length - 1 && i + 1 !== totalIdx;
    r.setProperties(sp);
    const rs = r.children.find(c => c.type === 'SLOT'); rs.children.forEach(c => c.remove()); rs.setBoundVariable('itemSpacing', gap);
    const c1 = V('cell', '☰ Type=Text').createInstance(); rs.appendChild(c1);
    c1.setProperties({ [pk(c1, '✎ Text')]: it.label }); c1.name = col1; c1.layoutSizingHorizontal = 'FILL';
    const t = c1.findOne(x => x.type === 'TEXT'); t.textAutoResize = 'HEIGHT'; t.maxLines = 1; t.textTruncation = 'ENDING'; /* 1 linha + Tooltip no hover (Jonathan, 04/12/2026) */
    const c2 = V('cell', '☰ Type=' + it.kind).createInstance(); rs.appendChild(c2);
    c2.setProperties({ [pk(c2, '✎ Amount')]: it.value }); c2.name = 'Valor'; c2.layoutSizingHorizontal = 'FIXED'; c2.resize(VALW, c2.height);
    rowsMade.push({ r, c1, c2, detail: it.detail });
  });
  // recuo do detalhe: padding esquerdo da célula ligado ao mesmo token do respiro lateral da linha (spacing/inset-md)
  for (const m of rowsMade) {
    if (m.detail) { const v = await figma.variables.getVariableByIdAsync(m.r.boundVariables.paddingLeft.id); m.c1.setBoundVariable('paddingLeft', v); }
    fit(m.c1); fit(m.c2);
  }
  orig.name = '❌ DEPRECATED - ' + orig.name + ' (substituída por ' + card.id + ', ' + DATE + ')'; orig.visible = false;
  report.push({ from: id, to: card.id, title, rows: lines.length, total: totalIdx >= 0 ? lines[totalIdx].label : null });
}
// segunda passada: a altura só é confiável depois que a largura FILL assentou
for (const rep of report) {
  const c = await figma.getNodeByIdAsync(rep.to);
  for (const r of c.children.find(x => x.name === '⇄ Body').children.slice(1)) r.children.find(x => x.type === 'SLOT').children.forEach(fit);
}
return report;
