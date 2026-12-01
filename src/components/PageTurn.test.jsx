import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import PageTurn from './PageTurn'

const renderTurn = (pageId) =>
  render(
    <MemoryRouter>
      <PageTurn pageId={pageId} />
    </MemoryRouter>,
  )

describe('US2 · Rodapé de folhear', () => {
  it('no Perfil (primeira página) mostra 01 / 05, Anterior desativado e Próxima para o Destaque', () => {
    renderTurn('perfil')

    expect(screen.getByText('01 / 05')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Anterior/ })).not.toBeInTheDocument()
    expect(screen.getByText(/Anterior/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Próxima' })).toHaveAttribute('href', '/destaque')
  })

  it('no meio da revista liga as duas vizinhas', () => {
    renderTurn('destaque')

    expect(screen.getByText('02 / 05')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Próxima' })).toHaveAttribute('href', '/projetos')
  })

  it('o Roadmap fica entre Projetos e Contato', () => {
    renderTurn('roadmap')

    expect(screen.getByText('04 / 05')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveAttribute('href', '/projetos')
    expect(screen.getByRole('link', { name: 'Próxima' })).toHaveAttribute('href', '/contato')
  })

  it('na última página troca Próxima por Voltar ao início', () => {
    renderTurn('contato')

    expect(screen.getByText('05 / 05')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveAttribute('href', '/roadmap')
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
    expect(screen.queryByRole('link', { name: 'Próxima' })).not.toBeInTheDocument()
  })
})
