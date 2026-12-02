import Photo from '../components/Photo'
import SmartLink from '../components/SmartLink'
import StackList from '../components/StackList'
import Type from '../components/Type'
import { projetos } from '../content/site'

export default function Projetos() {
  return (
    <div className="sheet">
      <h1 className="page-title">
        <Type text="Outras obras" />
      </h1>

      <ul className="cards" aria-label="Projetos">
        {projetos.map((projeto) => (
          <li key={projeto.number}>
            <SmartLink className="card" href={projeto.url} fallback="div">
              <Photo image={projeto.image} />
              <h2 className="card-title">
                <span className="kicker">
                  <Type text={projeto.number} />
                </span>{' '}
                <span className="card-name">
                  <Type text={projeto.name} />
                </span>
              </h2>
              {/* etiqueta de papel no canto do print, carimbada na entrada da página */}
              {projeto.status && (
                <span className="selo">
                  <span className="selo-paper" data-stamp="">
                    <Type text={projeto.status} />
                  </span>
                </span>
              )}
              <span className="card-desc">
                <Type text={projeto.description} />
              </span>
              <StackList
                items={projeto.stack}
                className="stack-list--small"
                aria-label={`Stack do ${projeto.name}`}
              />
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
