## O que muda

<!-- Descreva a mudança e o motivo. Se fecha uma issue: "Fecha #123". -->

## Como testar

<!-- Passos para conferir a mudança. -->

## Checklist

- [ ] `npm run lint`, `npm run typecheck` e `npm test` passam
- [ ] Nenhum segredo (`.env`, senha, chave Pix) incluído
- [ ] Mudança de schema com migration e, se preciso, `GRANT` em `prisma/db-roles.ts`
- [ ] Nova fonte validada com `npm run feeds:validate`
- [ ] README ou `.env.example` atualizados, se a mudança exigir
