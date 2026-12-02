import { Link } from 'react-router'
import Type from '../components/Type'

export default function NaoEncontrada() {
  return (
    <div className="sheet">
      <h1 className="page-title">
        <Type text="Página não encontrada" />
      </h1>
      <p className="body-copy">
        <Type text="Essa página foi arrancada da revista. Volte ao início e folheie de novo." />
      </p>
      <p>
        <Link className="turn turn--next" to="/">
          Voltar ao início
        </Link>
      </p>
    </div>
  )
}
