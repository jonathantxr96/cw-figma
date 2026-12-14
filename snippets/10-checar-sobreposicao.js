// figma_execute (timeout 30000) · confere sobreposição por bounding box entre os filhos visíveis de um nó
// (section, frame ou página). Retorno enxuto: contagem e até 20 pares de ids.
const PAI_ID = 'COLE_O_ID_DO_PAI';
const MARGEM = 0; // > 0 também acusa vizinhos a menos de MARGEM px

const pai = await figma.getNodeByIdAsync(PAI_ID);
const caixas = pai.children
  .filter(n => n.visible && n.absoluteBoundingBox)
  .map(n => ({ id: n.id, b: n.absoluteBoundingBox }));
const pares = [];
for (let i = 0; i < caixas.length; i++) {
  for (let j = i + 1; j < caixas.length; j++) {
    const a = caixas[i].b, b = caixas[j].b;
    const cruza = a.x < b.x + b.width + MARGEM && b.x < a.x + a.width + MARGEM &&
                  a.y < b.y + b.height + MARGEM && b.y < a.y + a.height + MARGEM;
    if (cruza) pares.push([caixas[i].id, caixas[j].id]);
  }
}
return { filhos: caixas.length, sobreposicoes: pares.length, pares: pares.slice(0, 20) };
