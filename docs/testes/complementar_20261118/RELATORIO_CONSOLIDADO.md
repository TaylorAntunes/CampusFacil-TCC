# CampusFácil — testes complementares e consolidação de rastreabilidade

Execução real em **18/11/2026**, fuso **America/Sao_Paulo**. Janela automatizada: **18/11/2026, 15:42:59 a 18/11/2026, 15:44:09**. Instantes UTC originais estão nos JSON/CSV. Projeto: C:\Users\taylor\Desktop\CampusFacil; commit de referência: **c865608d7ddc1c6757a4853369e658a4a3f3ce4c**.

## Resultado

**18 testes complementares executados, 18 aprovados, 0 reprovados e 0 bloqueados.** Foram produzidas **49 capturas originais**, além de duas folhas de contato para inspeção visual. A duração total da execução automatizada, incluindo preparação das contas, foi **70,332 s**; a soma das durações dos casos foi **67,610 s**. As durações incluem navegação, esperas de renderização, verificações e gravação de PNG; não representam latência de notificação nem benchmark de desempenho.

| Origem | Identificadores | Executados | Aprovados | Reprovados |
|---|---|---:|---:|---:|
| Rodada anterior, histórica | CT001–CT195 | 195 | 195 | 0 |
| Nova execução complementar | CT196–CT213 | 18 | 18 | 0 |
| Consolidação documental de IDs distintos | CT001–CT213 | 213 | 213 | 0 |

**Os 195 casos anteriores não foram reexecutados nesta tarefa.** Seus resultados e evidências foram preservados com a data e a origem anteriores. O total 213 descreve o acervo consolidado; não significa execução de 213 testes na versão atual. A suíte histórica antecede os ajustes de publicação no Render. A complementação utilizou cópias das fontes atuais, em ambiente local isolado, sem interagir com a hospedagem pública.

## Matriz de rastreabilidade do escopo solicitado

| Requisito | Testes complementares | Conclusão nos critérios definidos |
|---|---|---|
| RF09 — notificação de solicitação iniciada | CT196 | aprovado: aviso recebido no navegador do prestador sem recarregar; persistência e destinatário conferidos |
| RF11 — persistência do tema escuro | CT197 | aprovado: seleção por botão e 13 pontos de verificação de classe, armazenamento e fundo |
| RNF03 — resolução 1366 × 768, claro/escuro | CT198–CT213 | 16 combinações executadas; ver matriz detalhada abaixo |

O vínculo usa exatamente os identificadores e as descrições informadas para esta tarefa. Não foi inferida a cobertura de outros requisitos do TCC que não foram fornecidos.

## Procedimento, critérios e evidências

### RF09 — CT196

Criadas duas contas fictícias por POST /users, confirmadas pela caixa local e autenticadas por POST /sessions. Anúncio fictício criado pelo prestador. Dois contextos independentes de navegador representaram prestador e solicitante. O solicitante abriu o anúncio e clicou em **Solicitar serviço** no formulário real, com descrição de necessidade acadêmica.

Critérios: resposta HTTP 201; solicitação PENDING; evento **new_notification** recebido no navegador do prestador sem reload; aviso e contador visíveis; notificação persistida como não lida para o prestador; metadados ligados ao anúncio e à solicitação; recuperação por API e após reload; ausência dessa notificação na lista do solicitante.

Resultado: **aprovado**. Notificação 5c850b51-e476-4721-afef-0de7ff97db00, solicitação 2f86a5f0-c96a-4daf-9cf0-dddeaf1e24e2. A evidência combina a interface, frame Socket.IO, resposta HTTP e consulta ao PostgreSQL. O teste verificou o início/criação da solicitação, sem pressupor aceite ou conclusão do serviço.

- [Recebimento em tempo real](evidencias/capturas/CT196-prestador-recebimento-tempo-real.png)
- [Persistência após reload](evidencias/capturas/CT196-prestador-apos-reload.png)
- Logs: [http.json](evidencias/http.json), [socket.json](evidencias/socket.json) e registro CT196 em [complementares-resultados.json](evidencias/complementares-resultados.json).

### RF11 — CT197

Contexto iniciado em claro. O botão de tema selecionou escuro, sem edição do valor da preferência durante o caso. Após reload e navegações por links/URLs foram verificadas as telas de início, cadastro, login, explorar, perfil, chat, painel e solicitações. A sessão para as rotas protegidas foi pré-carregada a partir de autenticação real; isso não é um novo teste de login.

Critérios: **campusfacil-theme=dark**, classe raiz **dark** e fundo computado registrado a cada ponto. Resultado: **aprovado**, com **13 verificações**, todas mantendo o escuro; os estados observados e suas URLs estão no JSON. Navegação SPA foi exercitada entre páginas públicas; navegação completa e reload foram exercitados nas telas autenticadas. Não foi medida a existência de um eventual flash de tema durante carregamento.

Capturas CT197-escuro-1.png a CT197-escuro-13.png, na ordem dos estados registrados no JSON. O teste cobre persistência na mesma origem/navegador e armazenamento habilitado; não cobre sincronização entre dispositivos.

### RNF03 — CT198–CT213

Chromium com viewport CSS **1366 × 768**, DPR **1**, contextos independentes para cada página e tema. Não corresponde a teste em monitor físico ou em todos os fatores de escala do Windows.

Critérios automáticos: rota exata carregada, conteúdo específico presente, tema e preferência corretos, largura do documento/corpo até 1368 px (tolerância de 2 px), controle principal acessível dentro da viewport após rolagem quando necessária, compositor do chat dentro da tela e nenhum pageerror nas URLs da aplicação durante cada caso. Foram registradas dimensões, cores computadas, possíveis elementos extrapolados, caixa do controle e capturas de viewport e página inteira.

Inspeção visual: examinadas as 16 capturas de viewport nas folhas de contato e a captura RF09 do recebimento em tempo real. Não foram observadas sobreposições impeditivas ou perda dos controles principais nessa resolução. Início, cadastro, perfil e painel podem exigir rolagem vertical; o botão de cadastro fica abaixo da primeira dobra e é alcançável por rolagem, conforme critério e captura completa. Isso não é certificação WCAG ou análise de contraste de todos os elementos.

**Perfil** corresponde à rota pública /seller/:id, com sessão de outro participante para visualizar o perfil do prestador, conforme estrutura da suíte anterior. **Chat** contém conversa e mensagem fictícia; **Solicitações** contém a solicitação PENDING criada em CT196.

| ID | Requisito | Cenário | Resultado | Duração (s) |
|---|---|---|---|---:|
| CT196 | RF09 | Notificação ao iniciar solicitação de serviço | aprovado | 14,670 |
| CT197 | RF11 | Persistência do tema escuro após recarregar e navegar | aprovado | 17,090 |
| CT198 | RNF03 | inicio 1366x768 light | aprovado | 2,714 |
| CT199 | RNF03 | cadastro 1366x768 light | aprovado | 2,099 |
| CT200 | RNF03 | login 1366x768 light | aprovado | 2,083 |
| CT201 | RNF03 | explorar 1366x768 light | aprovado | 2,661 |
| CT202 | RNF03 | perfil 1366x768 light | aprovado | 2,100 |
| CT203 | RNF03 | chat 1366x768 light | aprovado | 2,065 |
| CT204 | RNF03 | painel 1366x768 light | aprovado | 2,381 |
| CT205 | RNF03 | solicitacoes 1366x768 light | aprovado | 2,160 |
| CT206 | RNF03 | inicio 1366x768 dark | aprovado | 2,418 |
| CT207 | RNF03 | cadastro 1366x768 dark | aprovado | 1,865 |
| CT208 | RNF03 | login 1366x768 dark | aprovado | 1,975 |
| CT209 | RNF03 | explorar 1366x768 dark | aprovado | 2,529 |
| CT210 | RNF03 | perfil 1366x768 dark | aprovado | 2,129 |
| CT211 | RNF03 | chat 1366x768 dark | aprovado | 2,167 |
| CT212 | RNF03 | painel 1366x768 dark | aprovado | 2,355 |
| CT213 | RNF03 | solicitacoes 1366x768 dark | aprovado | 2,149 |

Folhas de contato: [tema claro](evidencias/contato-light.png) e [tema escuro](evidencias/contato-dark.png). As capturas originais sem redução estão em evidencias/capturas/.

## Logs e ocorrências da instrumentação

- 0 pageerrors registrados nas URLs da aplicação; nenhuma resposta 4xx/5xx da API registrada pelo navegador nesta rodada.
- 19 erros **about:blank/localStorage** ocorreram no script de inicialização dos contextos, antes da navegação para o site. São ocorrências da instrumentação, preservadas em browser.json, e não foram classificadas como falha da aplicação. Acesso ao armazenamento funcionou nas URLs reais. Esses eventos antecedem os intervalos de execução de página de RNF03.
- 60 avisos de evolução do React Router e 151 erros de console **Failed to load resource: net::ERR_FAILED** foram preservados. Recursos externos foram deliberadamente bloqueados como na rodada anterior; imagens remotas podem aparecer quebradas e fontes podem usar fallback. A disponibilidade dessas integrações não foi avaliada.
- A primeira preparação interrompeu antes de executar qualquer ID por comparação de e-mail com maiúsculas, enquanto a aplicação normaliza para minúsculas. A correção foi somente no script de teste. Os logs originais estão em evidencias/preparacao_tentativa_1/. Nenhuma classificação foi inventada a partir dessa tentativa.
- A criação de junction para dependências não foi permitida pelo ambiente. As fontes e dependências do frontend foram copiadas; isso foi uma adaptação de preparação, sem alteração do produto.

## Ambiente, isolamento e integridade

win32, 10.0.26200, x64; Node v24.19.0; Chromium 159.0.8154.6; Playwright 1.65.1. API local 127.0.0.1:4433, frontend localhost:5274. Banco exclusivo **campusfacil_audit_20261118183802**, PostgreSQL real com as 17 migrações. Os dados usados são fictícios. Confirmação de e-mail por caixa local, não por SMTP externo. Os endpoints e o Socket.IO não foram substituídos por mocks.

Comparados **283 arquivos** backend/frontend por SHA-256 antes e depois: **0 alterações**. Exclusões: dependências, build/dist, uploads, Git, .env e caixa local. [Integridade](evidencias/integridade-fontes.json). Nenhum código da aplicação foi alterado nesta tarefa; somente scripts/documentação/evidências de teste. O banco original e a demonstração pública não foram usados.

Não foram testados outros navegadores, hardware físico, escala de monitor, SMTP público, rede de produção ou fluxos além dos três requisitos delimitados. Aprovação é restrita aos critérios e dados executados.

## Conteúdo da entrega

- Este relatório, CASOS_DE_TESTE.md, CSVs complementares/consolidados e matriz de rastreabilidade.
- Scripts reutilizados de preparação/inicialização e novo script complementar; README com reprodução.
- Logs HTTP, WebSocket e navegador, durações individuais, 49 PNGs originais, folhas de contato e manifestos SHA-256.
- No ZIP, a rodada anterior está preservada como arquivo histórico separado, com seus 195 casos e evidências. Nenhuma credencial, token de sessão, caixa local, node_modules ou banco é distribuído.
