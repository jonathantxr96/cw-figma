// figma_execute (timeout 60000) · inventário de réplicas e origem dos componentes num nó (section, frame ou página).
// Conta instâncias da biblioteca (remote) e locais, frames desanexados (detachedInfo) e componentes locais.
// Não entra em instâncias (evita o "node does not exist" das Table 2/Table). Retorno enxuto: contagens e até MAX ids.
const RAIZ_ID = 'COLE_O_ID_DA_RAIZ'; // ou figma.currentPage.id
const MAX = 30;

const raiz = await figma.getNodeByIdAsync(RAIZ_ID);
const r = { instDS: 0, instLocal: [], desanexados: [], componentesLocais: [], semMain: [] };
const porMain = {};
const pilha = [raiz];
while (pilha.length) {
  const n = pilha.pop();
  if (n.type === 'INSTANCE') {
    let main = null;
    try { main = await n.getMainComponentAsync(); } catch (e) {}
    if (!main) { r.semMain.push(n.id); continue; }
    const nome = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : main.name;
    if (main.remote) r.instDS++; else { r.instLocal.push(n.id); porMain[nome] = (porMain[nome] || 0) + 1; }
    continue;
  }
  if (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') r.componentesLocais.push(n.id);
  if (n.type === 'FRAME' && n.detachedInfo) r.desanexados.push(n.id);
  if ('children' in n) for (const c of n.children) pilha.push(c);
}
const corta = a => ({ total: a.length, ids: a.slice(0, MAX) });
return {
  instanciasDS: r.instDS,
  instanciasLocais: corta(r.instLocal),
  locaisPorComponente: porMain,
  desanexados: corta(r.desanexados),
  componentesLocais: corta(r.componentesLocais),
  instanciasSemMain: corta(r.semMain),
};
