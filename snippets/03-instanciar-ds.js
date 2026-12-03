// figma_execute (timeout 90000) · instancia componente do DS Chef pela key (equivale a copiar e colar da biblioteca).
// Troque SET_KEY e VARIANT; importe uma key por vez (imports da biblioteca podem passar de 60 s).
const SET_KEY = 'COLE_A_KEY_DO_SET_AQUI';
const VARIANT = 'Hierarchy=Primary, Size=md, State=Default';
const PARENT_ID = figma.currentPage.selection[0] ? figma.currentPage.selection[0].id : null;

const set = await figma.importComponentSetByKeyAsync(SET_KEY);
const comp = set.children.find(c => c.name === VARIANT) || set.defaultVariant;
const inst = comp.createInstance();
if (PARENT_ID) {
  const parent = await figma.getNodeByIdAsync(PARENT_ID);
  if (parent && 'appendChild' in parent) parent.appendChild(inst);
}
return { id: inst.id, name: inst.name, variant: comp.name };
