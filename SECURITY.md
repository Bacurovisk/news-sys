# Política de segurança

## Versões suportadas

Só a versão atual da branch `main`, que é a que roda em produção em <https://news.neojr.com>.
Versões antigas e forks não recebem correção.

## Como reportar uma vulnerabilidade

**Não abra uma issue pública** para falhas de segurança. Use um destes canais privados:

1. **GitHub**: aba *Security* → *Report a vulnerability* (relato privado).
2. **E-mail**: contato@neojr.com, com o assunto `[segurança] news-sys`.

Inclua, se possível:

- o tipo de falha (ex.: XSS, SSRF no worker, injeção na busca) e onde ela está (rota, arquivo ou componente);
- os passos para reproduzir, ou uma prova de conceito mínima;
- o impacto que você enxerga.

## O que esperar

- Confirmação de recebimento em até **3 dias úteis**.
- Uma avaliação inicial em até **7 dias**, dizendo se a falha foi confirmada e o plano de correção.
- Crédito no registro da correção, se você quiser.

## Escopo

**Dentro**: o código deste repositório e a instância em `news.neojr.com`, incluindo o worker de
coleta (ex.: um feed ou página que faça o worker acessar endereços internos).

**Fora**:

- negação de serviço (DoS/DDoS), testes de carga e contornar o rate limit por volume;
- engenharia social, phishing e ataques físicos;
- relatórios automáticos de scanner sem prova de impacto;
- conteúdo publicado pelos veículos (títulos, resumos, imagens): pedidos de remoção vão para o
  contato em [`/fontes`](https://news.neojr.com/fontes);
- falhas em serviços de terceiros (veículos, Cloudflare), que devem ser reportadas a eles.

## Pesquisa de boa-fé

Testes feitos de boa-fé, dentro do escopo, sem degradar o serviço nem acessar dados que não sejam
públicos, não serão alvo de nenhuma ação.
