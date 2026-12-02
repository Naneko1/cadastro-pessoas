import { useEffect, useState } from 'react'
import {
  listarPessoas,
  buscarPessoas,
  criarPessoa,
  atualizarPessoa,
  excluirPessoa,
} from '../services/api'
import TabelaPessoas from './TabelaPessoas'

const formVazio = { nome: '', idade: '', cpf: '' }

function PainelControle() {
  const [pessoas, setPessoas] = useState([])
  const [form, setForm] = useState(formVazio)
  const [editandoId, setEditandoId] = useState(null)
  const [termo, setTermo] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    const dados = await listarPessoas()
    setPessoas(dados)
  }

  useEffect(() => {
    carregar().catch(() => setErro('Não foi possível conectar ao servidor. Verifique se o json-server está rodando.'))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((atual) => ({ ...atual, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMensagem('')
    setErro('')

    if (!form.nome.trim() || !form.idade || !form.cpf.trim()) {
      setMensagem('Preencha todos os campos.')
      return
    }

    const pessoa = {
      nome: form.nome.trim(),
      idade: Number(form.idade),
      cpf: form.cpf.trim(),
    }

    try {
      if (editandoId !== null) {
        await atualizarPessoa(editandoId, pessoa)
        setMensagem('Registro atualizado com sucesso!')
      } else {
        await criarPessoa(pessoa)
        setMensagem('Registro inserido com sucesso!')
      }
      setForm(formVazio)
      setEditandoId(null)
      await carregar()
    } catch {
      setErro('Não foi possível salvar. Verifique se o JSON Server está funcionando.')
    }
  }

  function handleEditar(pessoa) {
    setForm({ nome: pessoa.nome, idade: String(pessoa.idade), cpf: pessoa.cpf })
    setEditandoId(pessoa.id)
    setMensagem(`Editando o registro #${pessoa.id}`)
    setErro('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelarEdicao() {
    setForm(formVazio)
    setEditandoId(null)
    setMensagem('')
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja realmente excluir este registro?')) return

    try {
      await excluirPessoa(id)
      setMensagem('Registro excluído com sucesso!')
      setErro('')
      await carregar()
    } catch {
      setErro('Não foi possível excluir o registro.')
    }
  }

  async function handlePesquisar(e) {
    e.preventDefault()
    setMensagem('')
    setErro('')
    try {
      if (termo.trim() === '') {
        await carregar()
        return
      }
      const dados = await buscarPessoas(termo.trim())
      setPessoas(dados)
    } catch {
      setErro('Não foi possível realizar a pesquisa. Verifique o JSON Server.')
    }
  }

  async function limparPesquisa() {
    setTermo('')
    setMensagem('')
    setErro('')
    try {
      await carregar()
    } catch {
      setErro('Não foi possível carregar os registros.')
    }
  }

  return (
    <main className="container">
      <div className="painel-cabecalho">
        <div>
          <p className="eyebrow">ADMINISTRAÇÃO</p>
          <h1>Painel de Controle</h1>
          <p className="subtitulo">Área de gerenciamento – inserir, pesquisar, editar e excluir registros.</p>
        </div>
        <span className="selo-rota">Rota oculta</span>
      </div>

      {mensagem && <p className="alerta" role="status">{mensagem}</p>}
      {erro && <p className="alerta alerta-erro" role="alert">{erro}</p>}

      <div className="painel-grid">
        <form className="cartao" onSubmit={handleSubmit}>
          <h2>{editandoId !== null ? 'Editar pessoa' : 'Nova pessoa'}</h2>
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" value={form.nome} onChange={handleChange} placeholder="Ex.: Maria Silva" autoComplete="name" />
          <label htmlFor="idade">Idade</label>
          <input id="idade" name="idade" type="number" min="0" value={form.idade} onChange={handleChange} placeholder="Ex.: 30" />
          <label htmlFor="cpf">CPF</label>
          <input id="cpf" name="cpf" value={form.cpf} onChange={handleChange} placeholder="000.000.000-00" maxLength="14" />
          <div className="botoes">
            <button type="submit" className="btn btn-salvar">{editandoId !== null ? 'Atualizar (PUT)' : 'Inserir (POST)'}</button>
            {editandoId !== null && <button type="button" className="btn btn-cancelar" onClick={cancelarEdicao}>Cancelar</button>}
          </div>
        </form>

        <form className="cartao" onSubmit={handlePesquisar}>
          <h2>Pesquisar</h2>
          <label htmlFor="termo">Nome, idade ou CPF</label>
          <input id="termo" value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Digite para pesquisar" />
          <div className="botoes">
            <button type="submit" className="btn btn-pesquisar">Pesquisar (GET)</button>
            <button type="button" className="btn btn-cancelar" onClick={limparPesquisa}>Limpar</button>
          </div>
        </form>
      </div>

      <section className="lista-painel">
        <div className="lista-titulo">
          <h2>Registros</h2>
          <span>{pessoas.length} encontrado(s)</span>
        </div>
        <TabelaPessoas pessoas={pessoas} onEditar={handleEditar} onExcluir={handleExcluir} />
      </section>
    </main>
  )
}

export default PainelControle