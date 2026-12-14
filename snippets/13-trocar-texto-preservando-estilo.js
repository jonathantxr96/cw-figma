// figma_execute (timeout 30000) · troca o texto de nós TEXT sem perder estilo, cor e variáveis.
// Insere o texto novo no início herdando o estilo do 1º caractere (insertCharacters ... 'AFTER')
// e só depois apaga o antigo (deleteCharacters). Funciona em override de texto dentro de instância.
const TROCAS = [
  { id: 'COLE_O_ID_DO_TEXTO', texto: 'Novo texto' },
];

async function trocarTexto(node, novo) {
  const len = node.characters.length;
  const fontes = len ? node.getRangeAllFontNames(0, len) : [node.fontName];
  for (const f of fontes) if (f !== figma.mixed) await figma.loadFontAsync(f);
  if (!len) { node.characters = novo; return; }
  node.insertCharacters(0, novo, 'AFTER');
  node.deleteCharacters(novo.length, novo.length + len);
}

const feitos = [], falhas = [];
for (const t of TROCAS) {
  const n = await figma.getNodeByIdAsync(t.id);
  if (!n || n.type !== 'TEXT') { falhas.push(t.id); continue; }
  await trocarTexto(n, t.texto);
  feitos.push(n.id);
}
return { feitos: feitos.length, falhas };
