# Modelo do banco para o TCC

> **Aviso de versão conferido em 25/11/2026:** este documento e a figura/cópia do schema desta pasta representam a análise de **18/11/2026**, anterior à FK de notificações. Para o estado atual, consulte [schema do backend](../../backend/prisma/schema.prisma) e [revisão de 23/11](../testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md). A estrutura histórica e suas evidências foram preservadas.

- **schema.prisma:** cópia byte a byte de backend/prisma/schema.prisma.
- **RELATORIO_BANCO.md:** dicionário de dados, chaves, sessões, tokens e comparação das migrations.
- **RELACIONAMENTOS.md:** cardinalidades e distinção entre FKs e vínculos apenas lógicos no código.
- **MODELO_LOGICO.mmd:** fonte Mermaid 11.16.0, com 9 entidades e 61 atributos persistidos.
- **MODELO_LOGICO.png:** figura A4 retrato, 2480 × 3508 pixels, metadados de 300 dpi, tema claro.
- **MODELO_LOGICO.svg:** mesma figura vetorial, para ampliar sem perda ou inserir no editor que aceite SVG.
- **evidencias/:** hashes das fontes, 17 migrations copiadas, DDL gerada offline, catálogos reconstruídos, comparação e registro de renderização/verificação.

Para imprimir, use A4 retrato em tamanho integral; para incluir no TCC, mantenha a proporção e use a página para a figura, sem reduzir a uma coluna estreita. A tabela de User é mais densa; os campos também estão descritos no dicionário. U1 marca a unicidade conjunta de reviewerId e advertisementId em Review.

As linhas do diagrama representam somente relações declaradas por FK. Notification permanece isolada porque recipientId não possui FK no modelo atual. Session contém quatro colunas e se relaciona somente a User. Role e RequestStatus são enumerações, não novas tabelas.

Esta análise usa o repositório atualizado, não uma inspeção de uma instância do banco. Não foram executadas migrations, consultas de dados pessoais ou alterações de aplicação. Os scripts SQL copiados são evidência documental: não é necessário executá-los para usar a figura e os relatórios.
