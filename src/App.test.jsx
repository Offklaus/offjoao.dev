import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderAt } from './test/renderAt'

describe('US2 · Folhear a revista', () => {
  it('percorre as cinco páginas com Próxima e volta ao início', async () => {
    const user = userEvent.setup()
    renderAt('/')

    for (const folio of ['02 / 05', '03 / 05', '04 / 05', '05 / 05']) {
      await user.click(screen.getByRole('link', { name: 'Próxima' }))
      expect(screen.getByText(folio)).toBeInTheDocument()
    }

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Quem é o dev?' })).toBeInTheDocument()
  })

  it('marca a página atual no menu', () => {
    renderAt('/projetos')

    const menu = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(menu).getByRole('link', { name: 'Projetos' })).toHaveAttribute('aria-current', 'page')
    expect(within(menu).getByRole('link', { name: 'Perfil' })).not.toHaveAttribute('aria-current')
  })

  it('abre direto uma página interna pelo endereço', () => {
    renderAt('/projetos')

    expect(screen.getByRole('heading', { level: 1, name: 'Outras obras' })).toBeInTheDocument()
    expect(screen.getByText('03 / 05')).toBeInTheDocument()
  })

  it('atualiza o título da aba', () => {
    renderAt('/perfil')

    expect(document.title).toBe('offjoão.dev — Perfil')
  })

  it('oferece atalho para pular ao conteúdo', () => {
    renderAt('/')

    expect(screen.getByRole('link', { name: 'Pular para o conteúdo' })).toHaveAttribute('href', '#conteudo')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
  })

  it('mostra página não encontrada para endereço inexistente', () => {
    renderAt('/nao-existe')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
    expect(screen.queryByRole('navigation', { name: 'Folhear' })).not.toBeInTheDocument()
    expect(document.title).toBe('offjoão.dev — Página não encontrada')
  })
})

describe('Títulos em texto normal', () => {
  it.each([
    ['/', 'Quem é o dev?'],
    ['/destaque', 'Do chão de fábrica ao código'],
    ['/projetos', 'Outras obras'],
    ['/roadmap', 'Roadmap de estudos'],
    ['/contato', 'Fale comigo'],
    ['/nao-existe', 'Página não encontrada'],
  ])('%s mostra "%s" sem recorte de papel', (path, titulo) => {
    const { container } = renderAt(path)

    const h1 = container.querySelector('h1')
    expect(h1.textContent).toBe(titulo)
    expect(h1).toHaveClass('page-title')
    expect(container.querySelector('.cut')).not.toBeInTheDocument()
  })
})
