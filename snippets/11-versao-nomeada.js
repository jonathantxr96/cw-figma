// figma_execute (timeout 30000) · versão nomeada antes e depois de passe grande
// (mais de 1 set, mais de 10 nós ou qualquer variable). Rodar com FASE 'antes' no começo e 'depois' no fim.
// Timeout não é rollback: a versão é o rollback.
const O_QUE = 'Multicaixas · reempilhar section 05';          // o que muda
const FASE = 'antes';                                         // 'antes' | 'depois'
const DETALHE = 'ids: 123:456; intocado: sections READY_FOR_DEV; rollback: esta versão';

const d = new Date();
const dd = n => String(n).padStart(2, '0');
const data = dd(d.getDate()) + '/' + dd(d.getMonth() + 1) + '/' + d.getFullYear();
const titulo = O_QUE + ' · ' + FASE + ' · ' + data;
const v = await figma.saveVersionHistoryAsync(titulo, DETALHE);
return { versao: v.id, titulo };
