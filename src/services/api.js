// Em produção, configure VITE_API_URL com a URL do JSON Server.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const PESSOAS_URL = `${API_URL.replace(/\/$/, '')}/pessoas`

// GET: lista todas as pessoas.
export async function listarPessoas() {
  const resposta = await fetch(PESSOAS_URL)
  if (!resposta.ok) throw new Error('Não foi possível listar as pessoas.')
  return resposta.json()
}

// GET com filtro: pesquisa por nome, idade ou CPF.
export async function buscarPessoas(termo) {
  const resposta = await fetch(`${PESSOAS_URL}?q=${encodeURIComponent(termo)}`)
  if (!resposta.ok) throw new Error('Não foi possível pesquisar.')
  return resposta.json()
}

// POST: insere uma nova pessoa.
export async function criarPessoa(pessoa) {
  const resposta = await fetch(PESSOAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pessoa),
  })
  if (!resposta.ok) throw new Error('Não foi possível inserir o registro.')
  return resposta.json()
}

// PUT: substitui os dados de uma pessoa.
export async function atualizarPessoa(id, pessoa) {
  const resposta = await fetch(`${PESSOAS_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pessoa),
  })
  if (!resposta.ok) throw new Error('Não foi possível atualizar o registro.')
  return resposta.json()
}

// DELETE: exclui uma pessoa pelo id.
export async function excluirPessoa(id) {
  const resposta = await fetch(`${PESSOAS_URL}/${id}`, { method: 'DELETE' })
  if (!resposta.ok) throw new Error('Não foi possível excluir o registro.')
}