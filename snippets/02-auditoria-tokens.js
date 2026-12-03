// figma_execute · auditoria de tokens e modos da seleção (ou página atual).
// Conta: TEXT sem textStyleId, SOLID sem variable, padding/gap/radius sem variable, frames de tela sem modo explícito.
const roots = figma.currentPage.selection.length ? figma.currentPage.selection : figma.currentPage.children;
const out = { textSemStyle: [], solidSemToken: [], medidaSemToken: [], telaSemModo: [] };
const medidas = ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'itemSpacing', 'cornerRadius'];

function insideInstance(n) {
  let p = n.parent;
  while (p) { if (p.type === 'INSTANCE') return true; p = p.parent; }
  return false;
}

async function walk(n) {
  const inInst = insideInstance(n);
  if (n.type === 'TEXT' && !inInst && !n.textStyleId) out.textSemStyle.push(n.id);
  if ('fills' in n && Array.isArray(n.fills)) {
    n.fills.forEach(f => {
      if (f.type === 'SOLID' && f.visible !== false && !(f.boundVariables && f.boundVariables.color)) out.solidSemToken.push(n.id);
    });
  }
  if (!inInst && n.type === 'FRAME' && n.layoutMode !== 'NONE') {
    const bv = n.boundVariables || {};
    medidas.forEach(k => { if (n[k] > 0 && !bv[k]) out.medidaSemToken.push(n.id + ':' + k); });
  }
  if (n.type === 'FRAME' && n.parent && (n.parent.type === 'SECTION' || n.parent.type === 'PAGE')) {
    if (!n.explicitVariableModes || Object.keys(n.explicitVariableModes).length === 0) out.telaSemModo.push(n.id + ' ' + n.name);
  }
  if ('children' in n && n.type !== 'INSTANCE') for (const c of n.children) await walk(c);
}

for (const r of roots) await walk(r);
return {
  textSemStyle: out.textSemStyle.length,
  solidSemToken: out.solidSemToken.length,
  medidaSemToken: out.medidaSemToken.length,
  telaSemModo: out.telaSemModo,
  exemplos: { text: out.textSemStyle.slice(0, 10), solid: out.solidSemToken.slice(0, 10), medida: out.medidaSemToken.slice(0, 10) },
};
