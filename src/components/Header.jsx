import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="topo">
      <Link to="/" className="logo">SENAI · Cadastro de Pessoas</Link>
      <nav>
        <Link to="/">Home</Link>
        {/* O Painel de Controle não aparece aqui: a rota é oculta. */}
      </nav>
    </header>
  )
}

export default Header