// figma_execute (timeout 30000) · páginas, sections READY_FOR_DEV e bibliotecas de variables.
await figma.loadAllPagesAsync();
const pages = figma.root.children.map(p => {
  const frozen = p.children
    .filter(n => n.type === 'SECTION' && n.devStatus && n.devStatus.type === 'READY_FOR_DEV')
    .map(n => n.name);
  return { id: p.id, name: p.name, topFrames: p.children.length, readyForDev: frozen };
});
const libs = await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync();
return {
  file: figma.root.name,
  fileKey: figma.fileKey,
  pages,
  libraries: [...new Set(libs.map(l => l.libraryName + ' / ' + l.name))],
};
