// Sistema de restrição de acesso — BAMBAM FINANCEIRO
// -----------------------------------------------------
// Pra ADICIONAR/REMOVER usuários ou mudar permissões,
// edite APENAS o objeto PERMISSOES abaixo. Nada mais.
// -----------------------------------------------------
//
// ⚠ E-mails DEVEM ser em MINÚSCULAS (o sistema converte antes de comparar,
//    mas escreva minúsculo pra evitar confusão).
//
// 'todas' = acesso completo (admin)
// Lista = ['tela1', 'tela2', ...]  — só as telas listadas
//
// Nomes de tela válidos (arquivo .html sem o .html):
//   'index'  'pedido'  'pedido-novo'  'vendas-cadastros'  'contas-receber'  'folha'
//   (quando criar a tela nova, acrescente aqui: 'contas-pagar')
//
// A FOLHA tem lista própria: quem ganhar acesso a ela também precisa entrar
// no ADMINS do folha.html e nas regras do Firebase.

const PERMISSOES = {
  'pss@bambam.com':               'todas',
  'beutimar@bambam.com':          'todas',
  'braulio@bambam.com':           'todas'
  // corte@ e retorno@ ficam só no BAMBAM Produção (não usam o Financeiro).
  // Pra liberar alguém aqui: 'email@bambam.com': ['index', 'pedido', 'pedido-novo']
};

// Retorna a página inicial pra onde o usuário deve ir depois de logar
function paginaInicialDoUsuario(email) {
  const perms = PERMISSOES[String(email || '').toLowerCase()];
  if (!perms) return null;
  if (perms === 'todas') return 'index.html';
  const primeira = perms.find(p => p !== 'index') || 'index';
  return primeira + '.html';
}

// Checa se o e-mail pode acessar uma tela específica
function podeAcessar(email, tela) {
  const perms = PERMISSOES[String(email || '').toLowerCase()];
  if (!perms) return false;
  if (perms === 'todas') return true;
  return perms.includes(tela);
}

// Descobre o nome da tela pelo próprio arquivo HTML aberto
function telaAtual() {
  const path = window.location.pathname;
  const arquivo = path.substring(path.lastIndexOf('/') + 1);
  return arquivo.replace('.html', '').trim() || 'index';
}

// Coloca o link "Folha" no menu de todas as telas (só pra quem pode ver),
// sem precisar editar cada arquivo HTML
function incluirLinkFolha(email) {
  if (!podeAcessar(email, 'folha')) return;
  const nav = document.querySelector('.topbar .nav');
  if (!nav || nav.querySelector('a[href="folha.html"]')) return;
  const a = document.createElement('a');
  a.href = 'folha.html';
  a.textContent = 'Folha';
  // antes do link "Produção ↗", se existir
  nav.insertBefore(a, nav.querySelector('a[href^="http"]'));
}

function incluirLinkPagar(email) {
  if (!podeAcessar(email, 'contas-pagar')) return;
  const nav = document.querySelector('.topbar .nav');
  if (!nav || nav.querySelector('a[href="contas-pagar.html"]')) return;
  const a = document.createElement('a');
  a.href = 'contas-pagar.html';
  a.textContent = 'A Pagar';
  nav.insertBefore(a, nav.querySelector('a[href^="http"]'));
}

// Esconde do menu (topbar) os links que o usuário não pode acessar
function ajustarMenuPorPermissao(email) {
  incluirLinkFolha(email);
  incluirLinkPagar(email);
  incluirLinkFerias(email);
  const perms = PERMISSOES[String(email || '').toLowerCase()];
  if (!perms || perms === 'todas') return;
  const links = document.querySelectorAll('.topbar .nav a');
  links.forEach(a => {
    const href = (a.getAttribute('href') || '').replace('.html', '').trim();
    if (href && !perms.includes(href)) {
      a.style.display = 'none';
    }
  });
}

function incluirLinkFerias(email) {
  if (!podeAcessar(email, 'folha')) return;
  const nav = document.querySelector('.topbar .nav');
  if (!nav || nav.querySelector('a[href="ferias.html"]')) return;
  const a = document.createElement('a');
  a.href = 'ferias.html';
  a.textContent = 'Ocorrências';
  nav.insertBefore(a, nav.querySelector('a[href^="http"]'));
}
