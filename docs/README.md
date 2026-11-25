# Documentação técnica do CampusFácil

Índice conferido em **25/11/2026** para identificar as fontes atuais e os registros históricos do TCC.

## Código e estrutura atuais

- [Documentação explicativa](DOCUMENTACAO_EXPLICATIVA.md): propósito, funcionalidades, regras e limites do sistema.
- [Arquitetura](ARQUITETURA.md): componentes, camadas, persistência e autenticação.
- [API](API.md): rotas HTTP, autorização e eventos Socket.IO.
- [README do projeto](../README.md): instalação, execução e limitações da demonstração.
- [Schema Prisma do backend](../backend/prisma/schema.prisma): fonte principal do modelo atual. Inclui `Session`, `User.notifications`, `Notification.recipient` e índice de destinatário.
- [Migrations Prisma](../backend/prisma/migrations): 18 migrations no repositório; a última acrescenta a FK de notificações, interrompendo caso existam destinatários órfãos.
- [Revisão de 23/11/2026](testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md): alterações e pendências avaliadas antes dos testes com estudantes, com 21 casos aprovados após reteste documentado de instrumentação.
- [Resultados da revisão](testes/revisao_estudantes_20261123/RESULTADOS.csv) e [scripts](testes/revisao_estudantes_20261123/scripts): critérios, durações, resultados e reprodução.

O cadastro atual aceita exclusivamente `@aluno.ifce.edu.br`. As telas de login/cadastro não oferecem Google. A nova FK foi aplicada e ensaiada somente no banco de testes; este envio ao GitHub não aplica migrations ao banco original ou à hospedagem, nem publica a aplicação no Render. SMTP real, rate limiting, arquitetura de tokens, vínculo de avaliações a solicitações e o papel de Order têm as limitações descritas na revisão.

## Evidências anteriores

- [Complementação de 18/11/2026](testes/complementar_20261118/RELATORIO_CONSOLIDADO.md): 18 casos CT196–CT213. Os 195 casos originais não foram reexecutados nessa complementação.
- [Avaliação de 195 casos de 18/11/2026](testes/RELATORIO_TESTES.md): suíte histórica e seus relatórios. O arquivo RODADA_ATUAL.txt dessa suíte é um registro da avaliação original, não a indicação da revisão mais recente de todo o projeto.
- [Análise do banco de 18/11/2026](modelo-banco-tcc/RELATORIO_BANCO.md): relatório e figura históricos, com cópia do schema existente naquela data. Não incluem a FK de notificações acrescentada em 23/11. Não usar essa figura como modelo atual sem incorporar a mudança; consulte o schema do backend.

As evidências originais foram preservadas; não se alteraram resultados antigos para apresentá-los como testes da versão atual. As contas e mensagens nas evidências são fictícias. Arquivos de ambiente privados, tokens de execução, dependências e bancos de teste não são publicados.
