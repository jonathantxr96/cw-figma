// figma_execute (timeout 30000) · reempilha as colunas de uma section de telas e ajusta a altura.
// Colunas = filhos visíveis agrupados por x (tolerância TOL). Em cada coluna o primeiro item fica onde está;
// tela → card `notas ...` logo abaixo: GAP_NOTA; card (ou tela sem card) → próxima tela: GAP_TELA.
// Depois: section = conteúdo + RESPIRO embaixo; se a mãe for SECTION, mãe = fim da section + RESPIRO_MAE.
// Retorno enxuto: só contagens e ids movidos.
const SECTION_ID = 'COLE_O_ID_DA_SECTION';
const GAP_NOTA = 40, GAP_TELA = 160, TOL = 20, RESPIRO = 80, RESPIRO_MAE = 80;
const ehNota = n => /^notas/i.test(n.name);

const sec = await figma.getNodeByIdAsync(SECTION_ID);
const itens = sec.children.filter(n => n.visible);
const colunas = [];
for (const n of itens.slice().sort((a, b) => a.x - b.x)) {
  const col = colunas.find(c => Math.abs(c.x - n.x) <= TOL);
  if (col) col.itens.push(n); else colunas.push({ x: n.x, itens: [n] });
}
const movidos = [];
for (const col of colunas) {
  col.itens.sort((a, b) => a.y - b.y);
  let fim = col.itens[0].y + col.itens[0].height;
  for (let i = 1; i < col.itens.length; i++) {
    const n = col.itens[i], ant = col.itens[i - 1];
    const gap = ehNota(n) && !ehNota(ant) ? GAP_NOTA : GAP_TELA;
    if (Math.round(n.y) !== Math.round(fim + gap)) { n.y = fim + gap; movidos.push(n.id); }
    fim = n.y + n.height;
  }
}
const fundo = Math.max.apply(null, itens.map(n => n.y + n.height));
sec.resizeWithoutConstraints(sec.width, fundo + RESPIRO);
let mae = null;
if (sec.parent && sec.parent.type === 'SECTION') {
  const m = sec.parent;
  const fimFilhos = Math.max.apply(null, m.children.filter(n => n.visible).map(n => n.y + n.height));
  m.resizeWithoutConstraints(m.width, fimFilhos + RESPIRO_MAE);
  mae = { id: m.id, h: Math.round(m.height) };
}
return { colunas: colunas.length, itens: itens.length, movidos, section: { id: sec.id, h: Math.round(sec.height) }, mae };
