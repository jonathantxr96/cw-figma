// figma_execute · confere conexão, arquivo e página atual.
return {
  file: figma.root.name,
  fileKey: figma.fileKey,
  page: figma.currentPage.name,
  selection: figma.currentPage.selection.map(n => ({ id: n.id, name: n.name, type: n.type })),
};
