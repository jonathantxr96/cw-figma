// figma_execute (timeout 200000) · célula de tabela com mais de 2 tags (chip-wrap · ...) mostra as 2 primeiras
// e um indicativo "e mais N" (N = tags que faltam); as tags restantes aparecem no Tooltip ao passar o mouse.
// Decisão do Jonathan (04/12/2026), vale para todas as tabelas do Portal.
// As tags excedentes ficam ocultas (visible = false), nunca apagadas: o nome do indicativo lista quais são, para o dev.
// O indicativo é o texto "secondary" da Table 2/Cell Text 2 Lines (12, text/secondary, style e cor do DS), clonado.
// Percorre a página atual inteira; pula tabelas dentro de nós ocultos (DEPRECATED).
const S = await figma.importComponentSetByKeyAsync('d9f395e3fa6728294d687b0664ca4ef8dc54adc8');
const tmp = S.children.find(c => c.name === '☰ Type=Text 2 Lines').createInstance();
const sec = tmp.findAll(x => x.type === 'TEXT')[1];
await figma.loadFontAsync(sec.fontName);
const visible = n => { let q = n; while (q && q.type !== 'PAGE') { if (!q.visible) return false; q = q.parent; } return true; };
const slots = figma.currentPage.findAll(n => n.type === 'SLOT' && n.parent && n.parent.type === 'INSTANCE' && n.parent.parent && n.parent.parent.name === '⇄ Body');
const done = [];
for (const s of slots) {
  if (!visible(s)) continue;
  for (const c of s.children) {
    if (c.type !== 'FRAME') continue;
    const tags = c.children.filter(x => x.visible && x.name.indexOf('chip-wrap') === 0);
    if (tags.length <= 2) continue;
    const hidden = tags.slice(2);
    hidden.forEach(t => { t.visible = false; });
    const t = sec.clone(); c.appendChild(t);
    t.characters = 'e mais ' + hidden.length; t.textAutoResize = 'WIDTH_AND_HEIGHT'; t.maxLines = null; t.textTruncation = 'DISABLED';
    t.name = 'e mais ' + hidden.length + ' · tooltip no hover: ' + hidden.map(h => h.name.replace('chip-wrap · ', '')).join(', ');
    c.counterAxisAlignItems = 'CENTER'; c.layoutSizingVertical = 'HUG'; if (c.height < 60) { c.layoutSizingVertical = 'FIXED'; c.resize(c.width, 60); }
    done.push({ cell: c.id, indicativo: t.id, ocultas: hidden.length });
  }
}
tmp.remove();
return done;
// Exemplo de hover (um por tabela de exemplo): Tooltip publicado d977e215bdb2da771f18c2196a129f9d931a9e41, ◇ Position=Top,
// ✎ Message = tags restantes separadas por vírgula, ABSOLUTE no frame que envolve o card, com a seta no indicativo.
