import SmartLink from '../components/SmartLink'
import Type from '../components/Type'
import { contatos } from '../content/site'

export default function Contato() {
  return (
    <div className="sheet">
      <h1 className="page-title">
        <Type text="Fale comigo" />
      </h1>

      <ul className="channels" aria-label="Canais de contato">
        {contatos.map((canal) => (
          <li key={canal.type}>
            <SmartLink className="channel" href={canal.href} download={canal.download}>
              <span className="kicker">
                <Type text={canal.type} />
              </span>
              <span className="channel-label">
                <Type text={canal.label} tail={canal.href ? (canal.download ? ' ↓' : ' →') : undefined} />
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
