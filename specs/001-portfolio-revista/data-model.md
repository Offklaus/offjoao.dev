# Data Model: Portfólio "Revista 2002"

Todo o conteúdo vive em `src/content/site.js` como objetos JavaScript exportados.
Não há banco de dados nem estado mutável.

## Site

| Campo | Tipo | Regra |
|-------|------|-------|
| `brand` | string | marca no cabeçalho ("offjoão") |
| `domain` | string | sufixo da marca (".dev") |
| `author` | string | nome usado em "por João" |

## Page (`pages`, lista ordenada)

| Campo | Tipo | Regra |
|-------|------|-------|
| `id` | `'perfil' \| 'destaque' \| 'projetos' \| 'roadmap' \| 'contato'` | único |
| `path` | string | começa com `/`; único; o Perfil (primeira página) é `/` |
| `label` | string | texto do menu e do título da aba |
| `inMenu` | boolean | hoje todas aparecem no menu (a marca leva ao Perfil) |

**Derivados**: `number` = posição + 1, exibido com 2 dígitos ("02"); total = tamanho da
lista ("05"); `prev`/`next` = vizinhos na lista. A última página aponta `next` para o início
(o Perfil) com o rótulo "Voltar ao início ↺"; a primeira não tem `prev`.

## Image

| Campo | Tipo | Regra |
|-------|------|-------|
| `src` | string \| null | caminho em `public/` ou URL; `null` = ainda não fornecida |
| `alt` | string | obrigatório quando `src` existe |
| `placeholder` | string | texto entre colchetes mostrado quando `src` é `null` |
| `position` | string (opcional) | ponto focal no recorte (`object-position`), ex.: `'top'` para prints de site |

## Profile (`perfil`)

- `capa` e `site.role` saíram em 2026-11-27 com a página Capa.
- `perfil`: `titulo: string`, `lead`, `paragrafos: string[]`,
  `stack: string[]`, `photo: Image`.

## Project (`destaque` e `projetos`)

| Campo | Tipo | Regra |
|-------|------|-------|
| `number` | string | 2 dígitos, sequencial a partir de "01" (só em `projetos`) |
| `name` | string | obrigatório |
| `description` | string | 1 frase |
| `image` | Image | placeholder "[Print]" quando sem imagem |
| `url` | string \| null | `https://…`; `null` = cartão sem link |
| `stack` | string[] | tecnologias, cada uma com ícone (`src/content/stackIcons.js`) |
| `status` | string? | etiqueta no canto do print (ex.: `'Em produção'`); ausente = sem etiqueta (só em `projetos`) |

`destaque` acrescenta: `kicker`, `titulo: string`, `subtitulo`, `resumo`, `tipo`,
`stack`, `artigo: { label: string, href: string }` (PDF em `public/`). O `repo` saiu em
2026-12-07: a página mostra só o artigo.

## Roadmap (`roadmap`)

| Campo | Tipo | Regra |
|-------|------|-------|
| `titulo` | string | "Roadmap de estudos" |
| `faculdade.nome`, `faculdade.curso` | string | "UNINTER", "Engenharia de Software" |
| `faculdade.concluidas` | `{ ano, modulos: { modulo, disciplinas: string[] }[] }[]` | do mais antigo ao mais novo; só aprovadas, sem atividades extensionistas nem reprovações |
| `faculdade.cursando` | `{ ano, modulo, disciplinas: string[] }` | o módulo em curso, sem estágio nem atividades complementares |
| `alura.nome`, `alura.carreira` | string | "Alura", "Engenharia de Agentes de IA" |
| `alura.niveis` | `{ nome, sobre, cursos }[]` | na ordem da carreira (Base, Nível 1, 2 e 3) |
| `cursos[].titulo`, `cursos[].sub` | string | como na página da carreira |
| `cursos[].progresso` | número 0–100 | 100 = concluído, 1–99 = estudando agora (mostra a %), 0 = a fazer |
| `cursos[].checkpoint` | boolean | atividade de fim de nível; não conta como curso |

**Derivados**: total de disciplinas concluídas (hoje 46); cursos da Alura concluídos e em
andamento sobre o total sem checkpoints (hoje 5 de 24: a Base e os 3 primeiros do Nível 1; nenhum em
andamento: aí a parte "em andamento" não aparece). O progresso não se atualiza
sozinho: é copiado da Alura para `site.js`.

## ContactChannel (`contatos`, lista ordenada)

| Campo | Tipo | Regra |
|-------|------|-------|
| `type` | `'E-mail' \| 'GitHub' \| 'LinkedIn' \| 'Currículo'` | rótulo pequeno (kicker) |
| `label` | string | texto grande; placeholder entre colchetes enquanto não houver destino |
| `href` | string \| null | `mailto:`, `https://` ou caminho de arquivo em `public/`; `null` = sem link |
| `download` | boolean | `true` só para o currículo |

## Regras gerais

- Um valor `null` em `src`, `url` ou `href` nunca vira `href="#"`.
- `http(s)://` abre em nova aba; `mailto:` e arquivos abrem na mesma aba.
