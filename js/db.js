// db.js — versão ENXUTA para o BAMBAM FINANCEIRO
// O arquivo completo (cortes, notas, pagamentos...) fica no BAMBAM Produção.
// Aqui ficam só as poucas funções que o Financeiro pega emprestadas da produção:
//   - listar referências e cores (pra montar o Pedido Novo)
//   - ler/baixar o estoque (o estoque nasce na produção e a venda dá baixa)
// Os dados continuam no MESMO Firebase, em producao_dados/.
// REGRA: o Financeiro só LÊ refs/cores e só BAIXA estoque. Entrada de estoque é da Produção.

const colRefs    = () => PRODUCAO.doc('meta').collection('refs');
const colCores   = () => PRODUCAO.doc('meta').collection('cores');
const colEstoque = () => PRODUCAO.doc('op').collection('estoque');

// ============ CORES ============
async function listarCoresSalvas() {
  try {
    const snap = await colCores().orderBy('nome').get();
    return snap.docs.map(d => d.data().nome);
  } catch (e) {
    console.warn('Não deu pra carregar cores salvas:', e);
    return [];
  }
}
async function salvarCorSeNova(cor) {
  const nome = cor.trim().toUpperCase();
  if (!nome) return;
  try {
    await colCores().doc(nome).set({
      nome,
      criado_em: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (e) {
    console.warn('Não deu pra salvar cor:', e);
  }
}

// ============ REFS ============
async function listarRefs() {
  const snap = await colRefs().orderBy('ref').get();
  return snap.docs.map(d => d.data());
}

// ============ ESTOQUE ============
async function estoqueSKU(ref, cor, tam) {
  const id = `${ref}_${cor}_${tam}`;
  const doc = await colEstoque().doc(id).get();
  return doc.exists ? doc.data() : { ref, cor, tam, qtd: 0, qtd_aguardando: 0 };
}
async function adicionarAoEstoque(ref, cor, tam, qtd, data) {
  const id = `${ref}_${cor}_${tam}`;
  await colEstoque().doc(id).set({
    ref, cor, tam,
    qtd: firebase.firestore.FieldValue.increment(Number(qtd)),
    ultima_entrada: data || hojeISO()
  }, { merge: true });
}
