import { animate } from 'motion/react'
import { useLayoutEffect } from 'react'
import { INTRO, typeSchedule } from './intro'

/**
 * Roda a entrada da página dentro de `rootRef` (o <main>), antes da primeira pintura:
 * bate as letras dos <Type> e carimba os ícones. Se algo falhar, mostra tudo.
 */
export function useIntro(rootRef, enabled) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!enabled || !root) return undefined

    const running = []
    try {
      const blocks = Array.from(root.querySelectorAll('[data-type]'))
      const plan = typeSchedule(blocks.map((block) => block.children.length))

      // Máquina de escrever: cada letra (e o item de um ícone) aparece de uma vez no seu
      // instante. Um laço só revela todas: centenas de animações, uma por letra, faziam o
      // navegador engasgar.
      const strikes = []
      blocks.forEach((block, i) => {
        const { start, step } = plan[i]
        const host = block.closest(':has(> [data-stamp])')
        const stamp = host?.querySelector(':scope > [data-stamp]')
        if (stamp) {
          strikes.push({ el: host, at: start }, { el: stamp, at: start })
          running.push(
            animate(
              stamp,
              { scale: [INTRO.stamp.from, 1] },
              { type: 'spring', visualDuration: INTRO.stamp.settle, bounce: INTRO.stamp.bounce, delay: start },
            ),
          )
        }
        Array.from(block.children).forEach((letter, j) => strikes.push({ el: letter, at: start + j * step }))
      })
      strikes.sort((a, b) => a.at - b.at)

      if (strikes.length) {
        let next = 0
        let first = null
        let raf = 0
        const strike = (now) => {
          first ??= now
          const elapsed = (now - first) / 1000
          while (next < strikes.length && strikes[next].at <= elapsed) strikes[next++].el.style.opacity = '1'
          if (next < strikes.length) raf = requestAnimationFrame(strike)
        }
        raf = requestAnimationFrame(strike)
        running.push({ cancel: () => cancelAnimationFrame(raf) })
      }
    } catch {
      root.removeAttribute('data-intro')
    }

    return () => running.forEach((animation) => animation.cancel())
  }, [rootRef, enabled])
}
