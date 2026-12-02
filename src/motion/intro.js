/**
 * Entrada de cada página, no máximo 2 s, com os mesmos tempos e curvas em todas:
 * - type: os textos são batidos letra a letra, como numa máquina de escrever, todos no
 *   mesmo ritmo e em cascata na ordem da página.
 */
export const INTRO = {
  total: 2,
  type: {
    start: 0.25,
    stagger: 0.09,
    step: 0.03,
    strike: 0.04,
    lastStart: 1.2,
  },
  // ícone ao lado de um texto (ex.: stack do Perfil): carimbado quando o texto começa
  stamp: {
    from: 1.6,
    settle: 0.3,
    bounce: 0.2,
  },
}

/**
 * Início (s) e intervalo entre letras de cada bloco de texto. O intervalo é um só para a
 * página inteira: o padrão, ou o menor que ainda faz o bloco mais apertado caber no teto.
 */
export function typeSchedule(lengths, cfg = INTRO) {
  const { start, stagger, step, strike, lastStart } = cfg.type
  const count = lengths.length
  const gap = count > 1 ? Math.min(stagger, (lastStart - start) / (count - 1)) : 0
  const starts = lengths.map((_, i) => start + i * gap)

  let pageStep = step
  lengths.forEach((letters, i) => {
    if (letters > 1) {
      pageStep = Math.min(pageStep, (cfg.total - strike - starts[i]) / (letters - 1))
    }
  })

  return starts.map((blockStart) => ({ start: blockStart, step: pageStep }))
}
