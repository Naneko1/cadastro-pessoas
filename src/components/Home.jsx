import { useEffect, useState } from 'react'
import { listarPessoas } from '../services/api'
import TabelaPessoas from './TabelaPessoas'

function Home() {
  const [pessoas, setPessoas] = useState([])
  const [erro, setErro] = useState('')

  useEffect(() => {
    listarPessoas()
      .then((dados) => {
        setPessoas(dados)
        setErro('')
      })
      .catch(() => setErro('Não foi possível conectar ao servidor. Verifique se o json-server está rodando.'))
  }, [])

  return (
    <main className="container">
      <section className="destaque">
        <p className="eyebrow">ESCOLA TÉCNICA FUTURO</p>
        <h1>Cadastro de Pessoas</h1>
        <p>Consulte as pessoas cadastradas na base de dados (db.json).</p>
        <div className="contador">
          <strong>{pessoas.length}</strong> pessoas cadastradas
        </div>
      </section>

      {erro && <p className="alerta alerta-erro">{erro}</p>}
      <section>
        <h2 className="secao-titulo">Pessoas cadastradas</h2>
        <TabelaPessoas pessoas={pessoas} />
      </section>
    </main>
  )
}

export default Home