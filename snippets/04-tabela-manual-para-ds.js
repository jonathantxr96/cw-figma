// figma_execute (timeout 120000) · converte tabelas montadas à mão (frame vertical com "linha · cabeçalho" + "linha · X")
// em Card/Base (Flush) + Table 2/DataHeaderRow + Table 2/DataRow do DS Chef.
// Original fica oculto e renomeado ❌ DEPRECATED no mesmo lugar. Preencha IDS.
// Cabeçalho: se o irmão visível logo acima for 'caixas-header' ou 'g' (título, subtítulo, Button),
// ele vira Table 2/CardHeader (CTA na Action 1, à direita, alinhado ao título) e o bloco original é ocultado.
// Chave do CardHeader: 48be9e3bbe7d62bbb22ad1464461955504398e59 (variante '◇ State=Rest').
const IDS = [];
const DATE = '04/12/2026';
const K = { card: '5270c6c0030ffea08aa10604fbda09418fae7da4', hdr: 'c39658fcbe079bfc16e8bfa3c87486e8f380c157', row: 'd321be9318edf49edb5587d8820203d16fec7f05', cell: 'd9f395e3fa6728294d687b0664ca4ef8dc54adc8', hcell: 'd0a5dfafbacb19a8110c2082141efeda513c5709' };
const S = {};
for (const k of Object.keys(K)) S[k] = await figma.importComponentSetByKeyAsync(K[k]);
const V = (s, name) => S[s].children.find(c => c.name === name);
const cardV = V('card', '☰ Padding=Flush, ◇ State=Default'), hdrV = V('hdr', '◇ Fill=White'), rowV = V('row', '◇ Density=44, ◇ State=Rest'), cellV = V('cell', '☰ Type=Text'), hcellV = V('hcell', '☰ Type=Text');
const propKey = (inst, prefix) => Object.keys(inst.componentProperties).find(k => k.startsWith(prefix));
const noSel = inst => inst.setProperties({ [propKey(inst, '❖ Show Selection')]: false });
// padding horizontal do Table 2/Cell (token), aplicado nas células que reaproveitam conteúdo original
const probe = cellV.createInstance();
const padVar = probe.boundVariables && probe.boundVariables.paddingLeft ? await figma.variables.getVariableByIdAsync(probe.boundVariables.paddingLeft.id) : null;
const padVal = probe.paddingLeft; probe.remove();
const pad = n => ['paddingLeft', 'paddingRight'].forEach(k => { if (padVar) n.setBoundVariable(k, padVar); else n[k] = padVal; });
const report = [];
for (const id of IDS) {
  const orig = await figma.getNodeByIdAsync(id);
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
  const body = card.children.find(c => c.name === '⇄ Body');
  body.children.forEach(c => c.remove());
  const setW = (n, i) => { if (i === fillIdx) n.layoutSizingHorizontal = 'FILL'; else { n.layoutSizingHorizontal = 'FIXED'; n.resize(widths[i], n.height); } };
  // header
  const h = hdrV.createInstance(); body.appendChild(h); h.layoutSizingHorizontal = 'FILL'; noSel(h);
  const hs = h.children.find(c => c.type === 'SLOT'); hs.children.forEach(c => c.remove());
  head.children.forEach((col, i) => {
    const hc = hcellV.createInstance(); hs.appendChild(hc);
    hc.setProperties({ [propKey(hc, '✎ Label')]: col.type === 'TEXT' ? col.characters : '' });
    hc.name = col.type === 'TEXT' && col.characters ? col.characters : 'Ações';
    setW(hc, i);
  });
  // rows
  rows.forEach((r, ri) => {
    const row = rowV.createInstance(); body.appendChild(row); row.layoutSizingHorizontal = 'FILL'; noSel(row);
    row.name = r.name.replace('linha · ', 'Linha ' + (ri + 1) + ' · ');
    if (ri === rows.length - 1) row.setProperties({ [propKey(row, '❖ Show Divider')]: false });
    const rs = row.children.find(c => c.type === 'SLOT'); rs.children.forEach(c => c.remove());
    r.children.forEach((c, i) => {
      let n, wrapped = null;
      if (c.type === 'TEXT') {
        n = cellV.createInstance(); rs.appendChild(n);
        n.setProperties({ [propKey(n, '✎ Text')]: c.characters });
        n.name = head.children[i] && head.children[i].characters ? head.children[i].characters : c.name;
        { // texto quebra linha em vez de truncar, como no original
          const t = n.findOne(x => x.type === 'TEXT'); t.textTruncation = 'DISABLED'; t.maxLines = null; t.textAutoResize = 'HEIGHT';
          n.layoutSizingVertical = 'HUG';
        }
      } else {
        const label = 'célula · ' + (head.children[i] && head.children[i].characters ? head.children[i].characters : c.name);
        if (c.type === 'FRAME') { n = c.clone(); rs.appendChild(n); }
        else { n = figma.createFrame(); n.layoutMode = 'HORIZONTAL'; n.primaryAxisSizingMode = 'AUTO'; n.counterAxisSizingMode = 'AUTO'; n.fills = []; rs.appendChild(n); const cl = c.clone(); n.appendChild(cl); wrapped = cl; }
        n.name = label; pad(n); if (padVar) { n.setBoundVariable('paddingTop', padVar); n.setBoundVariable('paddingBottom', padVar); }
        if (n.layoutMode === 'HORIZONTAL') n.counterAxisAlignItems = 'CENTER';
      }
      setW(n, i);
      if (wrapped) wrapped.layoutSizingHorizontal = 'FILL';
    });
  });
  orig.name = '❌ DEPRECATED - ' + orig.name + ' (substituída por ' + card.id + ', ' + DATE + ')';
  orig.visible = false;
  report.push({ from: id, to: card.id, rows: rows.length });
}
return report;
