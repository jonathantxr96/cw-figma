// figma_execute (timeout 90000) · troca uma réplica manual por instância do DS Chef.
// Insere a instância no MESMO índice do mesmo pai, copia sizing e posição, aplica PROPS (por nome, sem o sufixo #id),
// copia textos da réplica para props TEXT cujo nome bate com uma camada TEXT dela, oculta a réplica e
// renomeia `❌ DEPRECATED - <nome> (substituída por <id>, dd/mm/aaaa)`. Nunca apaga.
// Importe uma key por vez (imports da biblioteca podem passar de 60 s). Depois: screenshot de recorte.
const REPLICA_ID = 'COLE_O_ID_DA_REPLICA';
const SET_KEY = 'COLE_A_KEY_DO_SET_AQUI'; // ou deixe '' e use COMPONENT_KEY
const COMPONENT_KEY = '';
const VARIANT = 'Hierarchy=Primary, Size=md, State=Default';
const PROPS = { /* 'Label': 'Salvar', 'Show Icon Leading': false */ };

const rep = await figma.getNodeByIdAsync(REPLICA_ID);
const pai = rep.parent;
let comp;
if (SET_KEY) {
  const set = await figma.importComponentSetByKeyAsync(SET_KEY);
  comp = set.children.find(c => c.name === VARIANT) || set.defaultVariant;
} else comp = await figma.importComponentByKeyAsync(COMPONENT_KEY);
const inst = comp.createInstance();
pai.insertChild(pai.children.indexOf(rep), inst);

const emAutoLayout = 'layoutMode' in pai && pai.layoutMode !== 'NONE';
if (emAutoLayout && rep.layoutPositioning !== 'ABSOLUTE') {
  inst.layoutSizingHorizontal = rep.layoutSizingHorizontal === 'FILL' ? 'FILL' : inst.layoutSizingHorizontal;
  inst.layoutSizingVertical = rep.layoutSizingVertical === 'FILL' ? 'FILL' : inst.layoutSizingVertical;
  if (rep.layoutSizingHorizontal === 'FIXED') inst.resize(rep.width, inst.height);
} else {
  if (emAutoLayout) inst.layoutPositioning = 'ABSOLUTE';
  inst.x = rep.x; inst.y = rep.y;
}

const defs = inst.componentProperties;
const chave = nome => Object.keys(defs).find(k => k.split('#')[0] === nome);
const aplicar = {};
for (const k of Object.keys(defs)) {
  if (defs[k].type !== 'TEXT') continue;
  const alvo = rep.findOne ? rep.findOne(n => n.type === 'TEXT' && n.name === k.split('#')[0]) : null;
  if (alvo) aplicar[k] = alvo.characters;
}
const semProp = [];
for (const nome of Object.keys(PROPS)) { const k = chave(nome); if (k) aplicar[k] = PROPS[nome]; else semProp.push(nome); }
if (Object.keys(aplicar).length) inst.setProperties(aplicar);

const d = new Date(), dd = n => String(n).padStart(2, '0');
const nomeAntigo = rep.name;
rep.visible = false;
rep.name = '❌ DEPRECATED - ' + nomeAntigo + ' (substituída por ' + inst.id + ', ' + dd(d.getDate()) + '/' + dd(d.getMonth() + 1) + '/' + d.getFullYear() + ')';
return { instancia: inst.id, variante: comp.name, replica: rep.id, propsAplicadas: Object.keys(aplicar).length, semProp };
