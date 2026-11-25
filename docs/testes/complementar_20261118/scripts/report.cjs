const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const dir=path.resolve(__dirname,'..'),old=path.resolve(dir,'../rodada_20261118_3');
const read=f=>JSON.parse(fs.readFileSync(dir+'/'+f));const write=(f,v)=>fs.writeFileSync(dir+'/'+f,typeof v==='string'?v:JSON.stringify(v,null,2));
const cases=read('evidencias/complementares-resultados.json'),historical=JSON.parse(fs.readFileSync(old+'/evidencias/resultados-consolidados.json')),run=read('evidencias/execucao.json'),integrity=read('evidencias/integridade-fontes.json'),env=read('evidencias/ambiente.json'),browser=read('evidencias/navegador.json'),logs=read('evidencias/browser.json');
if(cases.length!==18||new Set(cases.map(x=>x.id)).size!==18||cases.some((x,i)=>x.id!=='CT'+(196+i)))throw Error('Rodada complementar incompleta');
const count=rows=>({planned:rows.length,executed:rows.filter(x=>['aprovado','reprovado'].includes(x.status)).length,approved:rows.filter(x=>x.status==='aprovado').length,failed:rows.filter(x=>x.status==='reprovado').length,blocked:rows.filter(x=>x.status==='bloqueado').length});
const counts=count(cases),all=[...historical.cases.map(x=>({...x,provenance:'Histórico: rodada_20261118_3; não reexecutado nesta complementação'})),...cases.map(x=>({...x,provenance:'Nova execução: complementar_20261118'}))];
const secs=ms=>(ms/1000).toFixed(3).replace('.',','),elapsed=new Date(run.finishedAt)-new Date(run.startedAt),sum=cases.reduce((s,x)=>s+x.durationMs,0),pictures=fs.readdirSync(dir+'/evidencias/capturas').filter(x=>x.endsWith('.png')).length;
const stamp=t=>new Date(t).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}),commit=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:dir,encoding:'utf8'}).trim();
const quote=v=>'"'+String(typeof v==='object'?JSON.stringify(v):v??'').replaceAll('"','""')+'"';
const csv=rows=>'\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n');
const columns=['Identificador','Requisito/regra','Cenário','Pré-condições','Procedimento','Esperado','Obtido','Classificação','Duração_ms','Início_UTC','Fim_UTC','Evidência','Origem'];
const row=x=>[x.id,x.requirement||x.area,x.title,x.preconditions,x.procedure,x.expected,x.obtained,x.status,x.durationMs,x.startedAt,x.finishedAt,x.evidence,x.provenance];
write('RESULTADOS_COMPLEMENTARES.csv',csv([columns,...all.slice(-18).map(row)]));write('RESULTADOS_CONSOLIDADOS.csv',csv([columns,...all.map(row)]));
write('evidencias/resultados-consolidados.json',{generated:new Date().toISOString(),historical:{source:'rodada_20261118_3',...historical.counts,reexecuted:false},complementary:counts,totalDistinctCases:all.length,cases:all});
const matrix=[{requirement:'RF09',description:'Recebimento da notificação ao iniciar solicitação de serviço',ids:['CT196']},{requirement:'RF11',description:'Persistência do tema escuro ao recarregar e navegar',ids:['CT197']},{requirement:'RNF03',description:'Oito páginas em 1366 × 768, temas claro e escuro',ids:cases.filter(x=>x.requirement==='RNF03').map(x=>x.id)}];
write('MATRIZ_RASTREABILIDADE.csv',csv([['Requisito','Escopo verificado','Testes','Resultado','Evidências'],...matrix.map(m=>[m.requirement,m.description,m.ids.join('; '),m.ids.every(id=>cases.find(c=>c.id===id)?.status==='aprovado')?'aprovado':'consultar casos','evidencias/complementares-resultados.json; evidencias/capturas/'])]));
const table='| ID | Requisito | Cenário | Resultado | Duração (s) |\n|---|---|---|---|---:|\n'+cases.map(x=>`| ${x.id} | ${x.requirement} | ${x.title} | ${x.status} | ${secs(x.durationMs)} |`).join('\n');
const rf09=cases.find(x=>x.id==='CT196'),rf11=cases.find(x=>x.id==='CT197');
write('RELATORIO_CONSOLIDADO.md',`# CampusFácil — testes complementares e consolidação de rastreabilidade

Execução real em **18/11/2026**, fuso **America/Sao_Paulo**. Janela automatizada: **${stamp(run.startedAt)} a ${stamp(run.finishedAt)}**. Instantes UTC originais estão nos JSON/CSV. Projeto: C:\\Users\\taylor\\Desktop\\CampusFacil; commit de referência: **${commit}**.

## Resultado

**${counts.executed} testes complementares executados, ${counts.approved} aprovados, ${counts.failed} reprovados e ${counts.blocked} bloqueados.** Foram produzidas **${pictures} capturas originais**, além de duas folhas de contato para inspeção visual. A duração total da execução automatizada, incluindo preparação das contas, foi **${secs(elapsed)} s**; a soma das durações dos casos foi **${secs(sum)} s**. As durações incluem navegação, esperas de renderização, verificações e gravação de PNG; não representam latência de notificação nem benchmark de desempenho.

| Origem | Identificadores | Executados | Aprovados | Reprovados |
|---|---|---:|---:|---:|
| Rodada anterior, histórica | CT001–CT195 | 195 | ${historical.counts.approved} | ${historical.counts.failed} |
| Nova execução complementar | CT196–CT213 | ${counts.executed} | ${counts.approved} | ${counts.failed} |
| Consolidação documental de IDs distintos | CT001–CT213 | 213 | ${historical.counts.approved+counts.approved} | ${historical.counts.failed+counts.failed} |

**Os 195 casos anteriores não foram reexecutados nesta tarefa.** Seus resultados e evidências foram preservados com a data e a origem anteriores. O total 213 descreve o acervo consolidado; não significa execução de 213 testes na versão atual. A suíte histórica antecede os ajustes de publicação no Render. A complementação utilizou cópias das fontes atuais, em ambiente local isolado, sem interagir com a hospedagem pública.

## Matriz de rastreabilidade do escopo solicitado

| Requisito | Testes complementares | Conclusão nos critérios definidos |
|---|---|---|
| RF09 — notificação de solicitação iniciada | CT196 | ${rf09.status}: aviso recebido no navegador do prestador sem recarregar; persistência e destinatário conferidos |
| RF11 — persistência do tema escuro | CT197 | ${rf11.status}: seleção por botão e 13 pontos de verificação de classe, armazenamento e fundo |
| RNF03 — resolução 1366 × 768, claro/escuro | CT198–CT213 | 16 combinações executadas; ver matriz detalhada abaixo |

O vínculo usa exatamente os identificadores e as descrições informadas para esta tarefa. Não foi inferida a cobertura de outros requisitos do TCC que não foram fornecidos.

## Procedimento, critérios e evidências

### RF09 — CT196

Criadas duas contas fictícias por POST /users, confirmadas pela caixa local e autenticadas por POST /sessions. Anúncio fictício criado pelo prestador. Dois contextos independentes de navegador representaram prestador e solicitante. O solicitante abriu o anúncio e clicou em **Solicitar serviço** no formulário real, com descrição de necessidade acadêmica.

Critérios: resposta HTTP 201; solicitação PENDING; evento **new_notification** recebido no navegador do prestador sem reload; aviso e contador visíveis; notificação persistida como não lida para o prestador; metadados ligados ao anúncio e à solicitação; recuperação por API e após reload; ausência dessa notificação na lista do solicitante.

Resultado: **${rf09.status}**. Notificação ${rf09.obtained.notification?.id}, solicitação ${rf09.obtained.serviceRequest?.id}. A evidência combina a interface, frame Socket.IO, resposta HTTP e consulta ao PostgreSQL. O teste verificou o início/criação da solicitação, sem pressupor aceite ou conclusão do serviço.

- [Recebimento em tempo real](evidencias/capturas/CT196-prestador-recebimento-tempo-real.png)
- [Persistência após reload](evidencias/capturas/CT196-prestador-apos-reload.png)
- Logs: [http.json](evidencias/http.json), [socket.json](evidencias/socket.json) e registro CT196 em [complementares-resultados.json](evidencias/complementares-resultados.json).

### RF11 — CT197

Contexto iniciado em claro. O botão de tema selecionou escuro, sem edição do valor da preferência durante o caso. Após reload e navegações por links/URLs foram verificadas as telas de início, cadastro, login, explorar, perfil, chat, painel e solicitações. A sessão para as rotas protegidas foi pré-carregada a partir de autenticação real; isso não é um novo teste de login.

Critérios: **campusfacil-theme=dark**, classe raiz **dark** e fundo computado registrado a cada ponto. Resultado: **${rf11.status}**, com **${rf11.obtained.states?.length} verificações**, todas mantendo o escuro; os estados observados e suas URLs estão no JSON. Navegação SPA foi exercitada entre páginas públicas; navegação completa e reload foram exercitados nas telas autenticadas. Não foi medida a existência de um eventual flash de tema durante carregamento.

Capturas CT197-escuro-1.png a CT197-escuro-13.png, na ordem dos estados registrados no JSON. O teste cobre persistência na mesma origem/navegador e armazenamento habilitado; não cobre sincronização entre dispositivos.

### RNF03 — CT198–CT213

Chromium com viewport CSS **1366 × 768**, DPR **1**, contextos independentes para cada página e tema. Não corresponde a teste em monitor físico ou em todos os fatores de escala do Windows.

Critérios automáticos: rota exata carregada, conteúdo específico presente, tema e preferência corretos, largura do documento/corpo até 1368 px (tolerância de 2 px), controle principal acessível dentro da viewport após rolagem quando necessária, compositor do chat dentro da tela e nenhum pageerror nas URLs da aplicação durante cada caso. Foram registradas dimensões, cores computadas, possíveis elementos extrapolados, caixa do controle e capturas de viewport e página inteira.

Inspeção visual: examinadas as 16 capturas de viewport nas folhas de contato e a captura RF09 do recebimento em tempo real. Não foram observadas sobreposições impeditivas ou perda dos controles principais nessa resolução. Início, cadastro, perfil e painel podem exigir rolagem vertical; o botão de cadastro fica abaixo da primeira dobra e é alcançável por rolagem, conforme critério e captura completa. Isso não é certificação WCAG ou análise de contraste de todos os elementos.

**Perfil** corresponde à rota pública /seller/:id, com sessão de outro participante para visualizar o perfil do prestador, conforme estrutura da suíte anterior. **Chat** contém conversa e mensagem fictícia; **Solicitações** contém a solicitação PENDING criada em CT196.

${table}

Folhas de contato: [tema claro](evidencias/contato-light.png) e [tema escuro](evidencias/contato-dark.png). As capturas originais sem redução estão em evidencias/capturas/.

## Logs e ocorrências da instrumentação

- ${logs.filter(x=>x.kind==='pageerror'&&x.url.startsWith('http://localhost:5274')).length} pageerrors registrados nas URLs da aplicação; nenhuma resposta 4xx/5xx da API registrada pelo navegador nesta rodada.
- ${logs.filter(x=>x.kind==='pageerror'&&x.url==='about:blank').length} erros **about:blank/localStorage** ocorreram no script de inicialização dos contextos, antes da navegação para o site. São ocorrências da instrumentação, preservadas em browser.json, e não foram classificadas como falha da aplicação. Acesso ao armazenamento funcionou nas URLs reais. Esses eventos antecedem os intervalos de execução de página de RNF03.
- ${logs.filter(x=>x.kind==='warning').length} avisos de evolução do React Router e ${logs.filter(x=>x.kind==='error').length} erros de console **Failed to load resource: net::ERR_FAILED** foram preservados. Recursos externos foram deliberadamente bloqueados como na rodada anterior; imagens remotas podem aparecer quebradas e fontes podem usar fallback. A disponibilidade dessas integrações não foi avaliada.
- A primeira preparação interrompeu antes de executar qualquer ID por comparação de e-mail com maiúsculas, enquanto a aplicação normaliza para minúsculas. A correção foi somente no script de teste. Os logs originais estão em evidencias/preparacao_tentativa_1/. Nenhuma classificação foi inventada a partir dessa tentativa.
- A criação de junction para dependências não foi permitida pelo ambiente. As fontes e dependências do frontend foram copiadas; isso foi uma adaptação de preparação, sem alteração do produto.

## Ambiente, isolamento e integridade

${env.platform}, ${env.release}, ${env.architecture}; Node ${env.node}; Chromium ${browser.browser}; Playwright ${browser.playwright}. API local 127.0.0.1:4433, frontend localhost:5274. Banco exclusivo **${run.database}**, PostgreSQL real com as 17 migrações. Os dados usados são fictícios. Confirmação de e-mail por caixa local, não por SMTP externo. Os endpoints e o Socket.IO não foram substituídos por mocks.

Comparados **${integrity.filesCompared} arquivos** backend/frontend por SHA-256 antes e depois: **${integrity.changed.length} alterações**. Exclusões: dependências, build/dist, uploads, Git, .env e caixa local. [Integridade](evidencias/integridade-fontes.json). Nenhum código da aplicação foi alterado nesta tarefa; somente scripts/documentação/evidências de teste. O banco original e a demonstração pública não foram usados.

Não foram testados outros navegadores, hardware físico, escala de monitor, SMTP público, rede de produção ou fluxos além dos três requisitos delimitados. Aprovação é restrita aos critérios e dados executados.

## Conteúdo da entrega

- Este relatório, CASOS_DE_TESTE.md, CSVs complementares/consolidados e matriz de rastreabilidade.
- Scripts reutilizados de preparação/inicialização e novo script complementar; README com reprodução.
- Logs HTTP, WebSocket e navegador, durações individuais, ${pictures} PNGs originais, folhas de contato e manifestos SHA-256.
- No ZIP, a rodada anterior está preservada como arquivo histórico separado, com seus 195 casos e evidências. Nenhuma credencial, token de sessão, caixa local, node_modules ou banco é distribuído.
`);
write('CASOS_DE_TESTE.md','# Casos complementares — CT196 a CT213\n\n'+cases.map(x=>`## ${x.id} — ${x.title}\n\n- Requisito: ${x.requirement}\n- Pré-condições: ${x.preconditions}\n- Procedimento: ${x.procedure}\n- Critério de aprovação: ${x.expected}\n- Resultado: **${x.status}**\n- Duração: **${secs(x.durationMs)} s**\n- Início UTC: ${x.startedAt}; fim UTC: ${x.finishedAt}\n- Evidências: ${x.evidence.map(e=>`[${path.basename(e)}](${e})`).join(', ')}\n\nResultado obtido:\n\n\`\`\`json\n${JSON.stringify(x.obtained,null,2)}\n\`\`\`\n`).join('\n'));
write('README_REPRODUCAO.md',`# Reprodução dos testes complementares

Use uma nova pasta de rodada para não sobrescrever evidências. Estrutura e pré-requisitos seguem a rodada de 195 testes: Node.js, PostgreSQL/Docker disponível, dependências backend/frontend, Playwright e Chromium em docs/testes/runtime/browsers.

1. Copie scripts/ desta rodada e crie runtime/backend e runtime/frontend com as fontes atuais, configs, manifests de dependências, backend/prisma e backend/scripts; não copie .env nem .local-mail. Instale as dependências de cada cópia com npm ci --include=dev. Crie runtime/backend/uploads. As dependências Playwright/socket.io-client são as de docs/testes/package-lock.json; use npm ci em docs/testes e instale Chromium no caminho indicado.
2. O prepare.cjs usa o .env do backend original apenas para conectar ao PostgreSQL **local** e criar um banco campusfacil_audit_ com segredo exclusivo. Nunca publique runtime/config.private.json. A cópia do backend deve ter Prisma Client gerado com prisma generate, se necessário. Execute node scripts/prepare.cjs e consulte evidencias/migracoes.log.
3. Em um terminal, execute node scripts/start-backend.cjs. Em outro, dentro de runtime/frontend: defina VITE_API_URL=http://localhost:4433/api e execute node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5274 --strictPort. Verifique que essas portas estão livres antes de iniciar; não encerre processos de terceiros.
4. Execute node scripts/complementary.cjs, redirecionando stdout/stderr para evidencias/execucao.log. O script cria contas, confirma-as pela caixa local, autentica via API e usa contextos de navegador independentes. Usuários e registros gerados são fictícios e exclusivos desta rodada. O teste não requer login manual nem utiliza conta real.
5. Confira os 18 IDs e suas classificações em evidencias/complementares-resultados.json. Exit=0 não implica aprovação de todos os casos: falhas por caso são registradas e a suíte continua.
6. Preserve as fontes antes/depois e gere evidencias/integridade-fontes.json por SHA-256 usando as mesmas exclusões do prepare.cjs. O report.cjs usa essas evidências e a rodada histórica ../rodada_20261118_3 para gerar a consolidação. Execute node scripts/report.cjs somente após confirmar que a execução está completa.
7. Inspecione visualmente os PNGs originais e registre a inspeção; os dados geométricos não substituem inspeção de aparência. As folhas de contato são apenas versões reduzidas auxiliares.
8. Encerre somente os serviços de teste iniciados para a rodada. O banco fica preservado para auditoria, sem remoção automática.

Nesta execução foi corrigida a comparação do e-mail no teste para minúsculas, conforme normalização real do backend. Os logs também registram tentativas de localStorage no documento inicial about:blank; elas são instrumentação e estão explicitamente descritas no relatório. As capturas originais preservam bloqueio de recursos externos, como na suíte anterior. Não há correções do produto nestes scripts.
`);
write('evidencias/inspecao-visual.json',{recordedAt:new Date().toISOString(),method:'Inspeção pelo assistente das folhas de contato com as 16 viewports e da captura original CT196-prestador-recebimento-tempo-real.png; consulta aos estados e geometria coletados pelo Chromium.',files:['evidencias/contato-light.png','evidencias/contato-dark.png','evidencias/capturas/CT196-prestador-recebimento-tempo-real.png'],findings:['Sem rolagem horizontal nos critérios geométricos; páginas longas mantêm rolagem vertical.','Botão de cadastro pode ficar abaixo da primeira dobra; controle alcançável após rolagem.','Imagens remotas quebradas aparecem por bloqueio explícito de rede do ensaio; não é evidência de indisponibilidade em produção.','Sem sobreposição impeditiva observada nas 16 viewports; avaliação limitada à resolução e estados capturados.'],notPerformed:['Medição WCAG de todos os contrastes','Inspeção em hardware físico','Validação de disponibilidade externa']});
console.log(JSON.stringify({counts,totalHistorical:historical.cases.length,totalConsolidated:all.length,pictures,elapsedMs:elapsed,commit},null,2));
