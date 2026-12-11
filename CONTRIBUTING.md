# Como contribuir

Este é um projeto pessoal, mas issues e pull requests são bem-vindos.

## Antes de começar

- **Falha de segurança?** Não abra issue: siga o [SECURITY.md](SECURITY.md).
- **Pedido de remoção de conteúdo** (veículo ou autor)? Use o contato em
  [`/fontes`](https://news.neojr.com/fontes), não uma issue.
- **Bug, ideia ou nova fonte?** Abra uma issue usando um dos modelos. Para mudanças grandes,
  combine na issue antes de escrever código.

## Ambiente de desenvolvimento

Siga a seção [Desenvolvimento local](README.md#desenvolvimento-local) do README. Copie o
`.env.example` para `.env` e **nunca** faça commit de um `.env` real.

## Novas fontes

Siga a seção [Fontes](README.md#fontes) do README e rode `npm run feeds:validate` antes de abrir o
PR. Só entram feeds RSS públicos de veículos que permitem o acesso no `robots.txt`.

## Pull requests

1. Crie uma branch a partir da `main` (ex.: `fix/data-feed-uol`).
2. Mantenha o PR pequeno e focado em um assunto.
3. Antes de abrir, rode:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```
4. Mudou o schema do Prisma? Inclua a migration e, se o worker precisar escrever numa tabela
   nova, o `GRANT` em `prisma/db-roles.ts` (ver "Usuários do banco" no README).
5. Use mensagens de commit curtas em português, com prefixo `feat:`, `fix:`, `docs:` ou `refactor:`.
6. Preencha o modelo de PR.

Ao contribuir, você concorda que seu código seja distribuído sob a [licença MIT](LICENSE).
