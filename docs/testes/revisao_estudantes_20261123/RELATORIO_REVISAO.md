# Revisão do CampusFácil antes dos testes com estudantes

Correções e regressões executadas em **23/11/2026**, America/Sao_Paulo. **21 casos aprovados, 0 reprovados no resultado final**, identificadores EST001–EST021. A suíte de 195 casos e a complementação de 18 casos são históricas e não foram reexecutadas nem reclassificadas nesta revisão.

## Alterações implementadas

1. **Cadastro exclusivo @aluno.ifce.edu.br.** A validação do serviço, a mensagem do backend, o formulário, os placeholders, a confirmação de e-mail e os textos de início/rodapé/ajuda passaram a usar o domínio exato. A normalização para minúsculas e trim foi mantida. O controller continua validando os dados e encaminhando ao serviço que aplica a regra; não há validações de domínio conflitantes em duas camadas. Contas já existentes não foram reescritas ou invalidadas pela mudança da regra de cadastro.
2. **Perfis públicos com allowlist.** A consulta de listagem e o perfil individual usam seleção explícita de id, name, avatar_url, bio, location, response_time, skills e created_at. O serializer público repete a allowlist como proteção de saída. E-mail, curso, semestre, role, dados de confirmação e hashes não são retornados nessas rotas. O perfil autenticado /me conserva os dados próprios necessários. O e-mail também foi retirado do autor no detalhe público do anúncio, e a tela passou a orientar contato pelas conversas.
3. **Notificação de início do serviço comprovada.** O serviço já implementava emissão para o autor do anúncio quando o solicitante muda ACCEPTED para IN_PROGRESS; não foi necessário alterar essa regra. EST011 percorreu essa transição real, observou service_request_started no Socket.IO e na interface do prestador, conferiu os metadados e o registro não lido no PostgreSQL, verificou ausência do evento no terceiro e persistência após reload. Isso é diferente da notificação service_request emitida na criação PENDING, coberta anteriormente.
4. **FK de notificações preparada e validada em banco isolado.** User.notifications e Notification.recipient foram declarados; recipientId recebeu índice e FK com ON DELETE CASCADE / ON UPDATE CASCADE. A migration 20261123090000_notification_recipient_integrity usa transação e lock; se encontrar aviso sem usuário correspondente, interrompe sem apagar nem tentar atribuir destinatários. A seleção de cascata evita notificações órfãs após exclusão do usuário. A nova migration foi aplicada somente no banco de testes exclusivo, não no banco original nem no Render.

## Avaliações e demais decisões avaliadas

### Avaliações relacionadas a serviços concluídos

Os testes confirmaram a regra atual: o controller exige ServiceRequest COMPLETED do mesmo usuário/anúncio, recusa autoavaliação, notas inválidas, avaliação PENDING/IN_PROGRESS e duplicação. O banco continua impondo FKs para User/Advertisement, UNIQUE (reviewerId, advertisementId) e CHECK da faixa de notas.

**Ainda não existe FK entre Review e ServiceRequest nem garantia SQL da condição COMPLETED.** A regra de elegibilidade permanece na aplicação; SQL direto pode contorná-la. Não foi adicionado um serviceRequestId presumido aos registros históricos, nem uma relação que mudasse a exclusão de solicitações sem definir a política. Para fechar essa lacuna, a decisão recomendada é vincular cada avaliação a uma solicitação concluída identificada, planejar o preenchimento histórico e a política de exclusão/alteração de estado e implementar validação transacional ou mecanismo de banco com testes de concorrência. Esse reforço adicional não foi implementado nesta revisão e não é apresentado como resolvido.

### Limitação de requisições

Não foi encontrado limitador nas rotas sensíveis. Recomenda-se uma alteração própria para login, cadastro, reenvio e confirmação, com limite por IP e identidade normalizada, janelas/cooldown, Retry-After, política de proxy e armazenamento compartilhado se houver mais de uma instância. É necessário testar abuso e evitar bloquear vários estudantes que compartilhem o IP do campus. Nenhum limite ou proteção contra força bruta foi alegado como implementado.

### Armazenamento e renovação de tokens

O JWT de acesso permanece em localStorage. Isso mantém exposição em caso de XSS; uma migração para cookie HttpOnly ou BFF exige também desenho de CSRF, CORS e autenticação Socket.IO. O cookie denominado refreshToken é emitido, mas não há endpoint de renovação implementado nas rotas atuais. Não houve mudança silenciosa de armazenamento, de duração da sessão ou de protocolo de autenticação.

### Autenticação Google

Os botões Continuar com Google são visuais e não têm fluxo OAuth no backend. Não devem ser descritos como autenticação funcional nem utilizados como tarefa nos testes de estudantes. A decisão pendente é ocultar/desabilitar esses controles para o piloto ou implementar OAuth com validação e domínio institucional. Não foram criados clientes OAuth, credenciais nem permissões externas.

### Entidade Order

Order continua no schema. Não foram encontradas chamadas de criação prisma.order no backend; os fluxos atuais usam ServiceRequest. Remover a tabela sem confirmar histórico/relatórios e sem migration planejada poderia eliminar dados. A decisão pendente é justificar seu papel ou planejar descontinuação e preservação dos registros; não houve remoção automática.

Referência de segurança para a decisão sobre armazenamento: [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html). As conclusões sobre o que está implementado vêm do código local, não de uma certificação externa.

## Resultados reais

| ID | Cenário | Classificação final | Duração (s) |
|---|---|---|---:|
| EST001 | Cadastro recusa todos os domínios fora de aluno.ifce.edu.br | aprovado | 0.135 |
| EST002 | Cadastro institucional normaliza maiúsculas e espaços | aprovado | 1.231 |
| EST003 | Token de confirmação inválido e expirado | aprovado | 0.696 |
| EST004 | Reenvio de confirmação institucional | aprovado | 0.379 |
| EST005 | GET /sellers usa apenas campos públicos | aprovado | 0.015 |
| EST006 | GET /sellers/:id e anúncios associados não expõem dados privados | aprovado | 0.032 |
| EST007 | Detalhe público de anúncio não vaza e-mail do autor | aprovado | 0.013 |
| EST008 | Perfil pessoal autenticado preserva e-mail próprio | aprovado | 0.008 |
| EST009 | Avaliação antes de solicitação concluída é negada | aprovado | 0.023 |
| EST010 | Avaliação PENDING é negada | aprovado | 0.013 |
| EST011 | Notificação ao iniciar serviço (RF09 — IN_PROGRESS) | aprovado | 7.602 |
| EST012 | Terceiro não pode iniciar serviço | aprovado | 0.024 |
| EST013 | Avaliação IN_PROGRESS é negada | aprovado | 0.012 |
| EST014 | Avaliação concluída válida e duplicidade | aprovado | 0.112 |
| EST015 | Notas fora de 1–5 e fracionárias são negadas | aprovado | 0.033 |
| EST016 | FK de Notification bloqueia destinatário inexistente | aprovado | 0.004 |
| EST017 | Notification acompanha exclusão do destinatário | aprovado | 0.009 |
| EST018 | Migration recusa registros órfãos sem os apagar | aprovado | 0.022 |
| EST019 | Formulário recusa @ifce.edu.br sem enviar cadastro | aprovado | 1.444 |
| EST020 | Cadastro aluno, confirmação e login pelo navegador | aprovado | 3.842 |
| EST021 | Perfil público renderiza sem precisar de e-mail | aprovado | 1.852 |

Critérios individuais, respostas sanitizadas e durações: RESULTADOS.csv e evidencias/resultados.json. Logs HTTP, Socket.IO e navegador estão na mesma pasta. Capturas em evidencias/capturas/. Foram usados Chromium real, dois papéis autenticados e terceiro independente, PostgreSQL real e caixa local de verificação, sem mocks dos serviços da aplicação.

O teste EST018 falhou inicialmente porque o script omitiu aspas do identificador misto notifications_recipientId_fkey; o PostgreSQL procurou o nome convertido para minúsculas. O script foi corrigido e somente esse caso foi reexecutado. O resultado inicial e a classificação de instrumentação foram preservados em evidencias/tentativa_inicial/ e no histórico attempts de EST018. O reteste confirmou a exceção P0001 do preflight, rollback dos dados fictícios e restauração da FK. A migration e o código da aplicação não precisaram de correção por esse erro do teste.

## Ambiente e validações

- Banco isolado: **campusfacil_audit_20261123134821**, com **18 migrations aplicadas**. Versão: PostgreSQL 16.16 on x86_64-pc-linux-musl, compiled by gcc (Alpine 15.2.0) 15.2.0, 64-bit.
- Janela inicial UTC: 2026-11-23T13:49:02.233Z até 2026-11-23T13:49:22.314Z; reteste final UTC: 2026-11-23T13:50:06.275Z.
- Backend: prisma generate e npm run build aprovados; o build inclui tsc --noEmit. Frontend: npm run typecheck e npm run build aprovados, com aviso já existente de bundle acima de 500 kB.
- Comparados 285 arquivos corrigidos antes/depois dos testes: 0 mudanças durante a execução. Essa comparação não significa que a revisão deixou as fontes intactas: as alterações solicitadas foram realizadas antes de iniciar os testes.
- A confirmação de e-mail foi pela caixa local, não por entrega SMTP real a estudantes. Os tokens, senhas, caixa local e configurações privadas não fazem parte do pacote de evidências.
- A demonstração pública ainda precisa receber estas alterações e a migration, além de SMTP operacional. A revisão não publicou código nem alterou o banco original. Não foi executada a suíte completa de 195/213 casos ou testes de carga/concorrência.

## Arquivos da aplicação alterados ou criados

- README.md
- backend/prisma/schema.prisma
- backend/src/http/controllers/sellers/get-seller-profile-controller.ts
- backend/src/http/controllers/sellers/get-sellers-controller.ts
- backend/src/repositories/prisma/prisma-advertisements-repository.ts
- backend/src/repositories/prisma/prisma-users-repository.ts
- backend/src/repositories/users-repository.ts
- backend/src/services/errors/institutional-email-required-error.ts
- backend/src/services/get-seller-profile.ts
- backend/src/services/register.ts
- frontend/src/components/AIChatWidget.tsx
- frontend/src/components/Footer.tsx
- frontend/src/pages/Home.tsx
- frontend/src/pages/LoginPage.tsx
- frontend/src/pages/RegisterPage.tsx
- frontend/src/pages/ServiceDetail.tsx
- frontend/src/pages/VerifyEmailPage.tsx
- backend/src/utils/public-seller-profile.ts
- backend/prisma/migrations/20261123090000_notification_recipient_integrity/migration.sql

Os novos scripts/evidências estão em docs/testes/revisao_estudantes_20261123. Os relatórios/modelo de banco anteriores são históricos: o modelo atual passou a ter FK User–Notification e o domínio de cadastro foi alterado; não se deve usar o texto antigo como estado atual sem essa atualização.

## Aplicação da migration no ambiente de uso

A migration está no repositório local e foi ensaiada no banco isolado. Antes de aplicar ao ambiente de uso, preserve backup, confirme o alvo DATABASE_URL e verifique as notificações órfãs somente por contagem; se existirem, revise sua origem e política sem remoção automática. Use prisma migrate deploy no ambiente correto quando for realizar a atualização. Não use migrate reset, db push com perda de dados ou exclusão dos registros para contornar o preflight.

O reforço da integridade das avaliações, rate limiting, autenticação Google e arquitetura de tokens continuam decisões individuais pendentes; os 21 testes aprovados não certificam esses recursos como implementados.
