// figma_execute (timeout 240000) · converte tabelas montadas à mão (frame vertical com "linha · cabeçalho" + "linha · X")
// em Card/Base (Flush) + Table 2/CardHeader + Table 2/DataHeaderRow + Table 2/DataRow do DS Chef.
// Cabeçalho: se o irmão visível logo acima for 'caixas-header' ou 'g' (título, subtítulo, Button),
// ele vira Table 2/CardHeader (CTA na Action 1, à direita, alinhado ao título) e o bloco original é ocultado.
// Originais ficam ocultos e renomeados ❌ DEPRECATED no mesmo lugar. Preencha IDS.
const IDS = [];
const DATE = '04/12/2026';
const K = { card: '5270c6c0030ffea08aa10604fbda09418fae7da4', ch: '48be9e3bbe7d62bbb22ad1464461955504398e59', hdr: 'c39658fcbe079bfc16e8bfa3c87486e8f380c157', row: 'd321be9318edf49edb5587d8820203d16fec7f05', cell: 'd9f395e3fa6728294d687b0664ca4ef8dc54adc8', hcell: 'd0a5dfafbacb19a8110c2082141efeda513c5709' };
const S = {};
for (const k of Object.keys(K)) S[k] = await figma.importComponentSetByKeyAsync(K[k]);
const V = (s, name) => S[s].children.find(c => c.name === name);
const cardV = V('card', '☰ Padding=Flush, ◇ State=Default'), chV = V('ch', '◇ State=Rest'), hdrV = V('hdr', '◇ Fill=White'), rowV = V('row', '◇ Density=44, ◇ State=Rest'), cellV = V('cell', '☰ Type=Text'), hcellV = V('hcell', '☰ Type=Text');
const pk = (inst, prefix) => Object.keys(inst.componentProperties).find(k => k.startsWith(prefix));
const noSel = inst => inst.setProperties({ [pk(inst, '❖ Show Selection')]: false });
// padding do Table 2/Cell (spacing/inset-sm), aplicado nas células que reaproveitam conteúdo original
const probe = cellV.createInstance();
const padVar = await figma.variables.getVariableByIdAsync(probe.boundVariables.paddingLeft.id); probe.remove();
const pad4 = n => ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'].forEach(k => n.setBoundVariable(k, padVar));
async function buildHeader(card, title, sub, btn) {
  card.setProperties({ [pk(card, '❖ Show Header')]: true });
  const hslot = card.children.find(c => c.name === '⇄ Header'); hslot.children.forEach(c => c.remove());
  const ch = chV.createInstance(); hslot.appendChild(ch); ch.name = 'Table 2/CardHeader'; ch.layoutSizingHorizontal = 'FILL';
  const p = { [pk(ch, '✎ Title')]: title, [pk(ch, '❖ Show Subtitle')]: !!sub, [pk(ch, '❖ Show Actions')]: !!btn, [pk(ch, '❖ Show Action 1')]: !!btn, [pk(ch, '❖ Show Action 2')]: false };
  if (sub) p[pk(ch, '✎ Subtitle')] = sub;
  ch.setProperties(p);
  if (btn) {
    const a1 = ch.findOne(n => n.type === 'INSTANCE' && n.name === 'Action 1');
    a1.swapComponent(await btn.getMainComponentAsync());
    const bp = {}; for (const [k, v] of Object.entries(btn.componentProperties)) if (v.type !== 'VARIANT') bp[k] = v.value;
    a1.setProperties(bp);
  }
  return ch;
}
const report = [];
for (const id of IDS) {
  const orig = await figma.getNodeByIdAsync(id);
  const sibs = orig.parent.children.filter(c => c.visible);
  const prev = sibs[sibs.indexOf(orig) - 1];
  const hsrc = prev && (prev.name === 'caixas-header' || prev.name === 'g') ? prev : null;
  let title = null, sub = null, btn = null;
  if (hsrc) {
    const texts = hsrc.findAll(n => n.type === 'TEXT' && n.visible);
    title = texts[0] ? texts[0].characters : null; sub = texts[1] ? texts[1].characters : null;
    btn = hsrc.findOne(n => n.type === 'INSTANCE' && n.name === 'Button');
  }
  const lines = orig.children.filter(c => c.type === 'FRAME' && c.name.startsWith('linha'));
  const head = lines.find(l => l.name.includes('cabeçalho'));
  const rows = lines.filter(l => l !== head);
  const widths = head.children.map(c => c.width);
  const fillIdx = widths.indexOf(Math.max.apply(null, widths));
  const card = cardV.createInstance();
  const parent = orig.parent; parent.insertChild(parent.children.indexOf(orig) + 1, card);
  card.name = orig.name;
  card.layoutSizingHorizontal = orig.layoutSizingHorizontal === 'FILL' ? 'FILL' : 'FIXED';
  if (card.layoutSizingHorizontal === 'FIXED') card.resize(orig.width, card.height);
  if (title) await buildHeader(card, title, sub, btn);
  const body = card.children.find(c => c.name === '⇄ Body');
  body.children.forEach(c => c.remove());
  const setW = (n, i) => { if (i === fillIdx) n.layoutSizingHorizontal = 'FILL'; else { n.layoutSizingHorizontal = 'FIXED'; n.resize(widths[i], n.height); } };
  const h = hdrV.createInstance(); body.appendChild(h); h.layoutSizingHorizontal = 'FILL'; noSel(h); h.name = 'Cabeçalho de colunas';
  const hs = h.children.find(c => c.type === 'SLOT'); hs.children.forEach(c => c.remove());
  head.children.forEach((col, i) => {
    const hc = hcellV.createInstance(); hs.appendChild(hc);
    hc.setProperties({ [pk(hc, '✎ Label')]: col.type === 'TEXT' ? col.characters : '' });
    hc.name = col.type === 'TEXT' && col.characters ? col.characters : 'Ações';
    setW(hc, i);
  });
  rows.forEach((r, ri) => {
    const row = rowV.createInstance(); body.appendChild(row); row.layoutSizingHorizontal = 'FILL'; noSel(row);
    row.name = r.name.replace('linha · ', 'Linha ' + (ri + 1) + ' · ');
    if (ri === rows.length - 1) row.setProperties({ [pk(row, '❖ Show Divider')]: false });
    const rs = row.children.find(c => c.type === 'SLOT'); rs.children.forEach(c => c.remove());
    r.children.forEach((c, i) => {
      let n, wrapped = null;
      const colName = head.children[i] && head.children[i].characters ? head.children[i].characters : c.name;
      if (c.type === 'TEXT') {
        n = cellV.createInstance(); rs.appendChild(n);
        n.setProperties({ [pk(n, '✎ Text')]: c.characters }); n.name = colName;
        const t = n.findOne(x => x.type === 'TEXT'); t.textAutoResize = 'HEIGHT'; t.maxLines = 1; t.textTruncation = 'ENDING'; /* 1 linha + Tooltip no hover (Jonathan, 04/12/2026) */
        n.layoutSizingVertical = 'HUG';
      } else {
        if (c.type === 'FRAME') { n = c.clone(); rs.appendChild(n); }
        else { n = figma.createFrame(); n.layoutMode = 'HORIZONTAL'; n.primaryAxisSizingMode = 'AUTO'; n.counterAxisSizingMode = 'AUTO'; n.fills = []; rs.appendChild(n); const cl = c.clone(); n.appendChild(cl); wrapped = cl; }
        n.name = 'célula · ' + colName; pad4(n);
        if (n.layoutMode === 'HORIZONTAL') n.counterAxisAlignItems = 'CENTER';
      }
      setW(n, i);
      if (wrapped) wrapped.layoutSizingHorizontal = 'FILL';
    });
  });
  orig.name = '❌ DEPRECATED - ' + orig.name + ' (substituída por ' + card.id + ', ' + DATE + ')'; orig.visible = false;
  if (hsrc) { hsrc.name = '❌ DEPRECATED - ' + hsrc.name + ' (no CardHeader de ' + card.id + ', ' + DATE + ')'; hsrc.visible = false; }
  report.push({ from: id, to: card.id, rows: rows.length, title, cta: btn ? 'yes' : 'no' });
}
return report;
