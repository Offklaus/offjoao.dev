import Photo from '../components/Photo'
import StackMarquee from '../components/StackMarquee'
import Type from '../components/Type'
import { perfil } from '../content/site'

export default function Perfil() {
  return (
    <div className="sheet">
      <h1 className="page-title">
        <Type text={perfil.titulo} />
      </h1>

      <div className="spread perfil-spread">
        <Photo image={perfil.photo} />

        <div className="perfil-text">
          <p className="lead-serif">
            <Type text={perfil.lead} />
          </p>
          {perfil.paragrafos.map((texto) => (
            <p key={texto} className="body-copy">
              <Type text={texto} />
            </p>
          ))}
          <div className="stack-block">
            <StackMarquee items={perfil.stack} title="Stack" />
          </div>
        </div>
      </div>
    </div>
  )
}
