import Photo from '../components/Photo'
import SmartLink from '../components/SmartLink'
import StackList from '../components/StackList'
import Type from '../components/Type'
import { withBase } from '../content/base'
import { destaque } from '../content/site'

/**
 * Matéria de capa (TCC): título, depois o texto (problema,
 * solução e os botões) à esquerda e o print + ficha técnica à direita.
 */
export default function Destaque() {
  return (
    <div className="sheet destaque">
      <div className="destaque-head">
        <span className="kicker">
          <Type text={destaque.kicker} />
        </span>
        <h1 className="page-title destaque-title">
        <Type text={destaque.titulo} />
      </h1>
      </div>

      <div className="spread destaque-spread">
        <div className="destaque-text">
          <p className="subtitulo">
            <Type text={destaque.subtitulo} />
          </p>

          <div className="destaque-bloco">
            <h2 className="kicker">
              <Type text="O problema" />
            </h2>
            <p className="body-copy">
              <Type text={destaque.problema} />
            </p>
          </div>

          <div className="destaque-bloco">
            <h2 className="kicker">
              <Type text="A solução" />
            </h2>
            <p className="body-copy">
              <Type text={destaque.solucao} />
            </p>
          </div>

          <div className="destaque-acoes">
            <a
              className="turn turn--next"
              href={withBase(destaque.artigo.href)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {destaque.artigo.label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (PDF, abre em nova aba)</span>
            </a>
            <SmartLink className="repo-link" href={destaque.repo.href}>
              {destaque.repo.label}
              {destaque.repo.href && <span aria-hidden="true"> ↗</span>}
            </SmartLink>
          </div>
        </div>

        <div className="destaque-media">
          <Photo image={destaque.image} />
          <dl className="ficha">
            <div className="ficha-row">
              <dt className="kicker">
                <Type text="Tipo" />
              </dt>
              <dd>
                <Type text={destaque.tipo} />
              </dd>
            </div>
            <div className="ficha-row">
              <dt className="kicker">
                <Type text="Stack" />
              </dt>
              <dd>
                <StackList
                  items={destaque.stack}
                  className="stack-list--small"
                  aria-label="Stack do OEE-Fabric"
                />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
