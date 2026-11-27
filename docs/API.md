# API do CampusFácil

Referência das rotas declaradas em backend/src/http/controllers e registradas por [server.ts](../backend/src/server.ts), conferida em **27/11/2026**. Esta é documentação do código atual, não um relatório de disponibilidade da hospedagem nem uma especificação OpenAPI gerada.

## Convenções e autenticação

- Base local: **http://localhost:3333/api**. Os caminhos nas tabelas já incluem /api.
- JSON usa Content-Type: application/json. Os uploads utilizam multipart/form-data.
- Rotas marcadas **Sim** exigem JWT, normalmente em Authorization: Bearer <JWT_DE_ACESSO>. O valor entre sinais é um placeholder, não uma credencial distribuída.
- JWT de acesso contém sub=User.id e sid=Session.id. A sessão precisa pertencer ao usuário, não estar revogada e não estar expirada. E-mail confirmado só é exigido quando EMAIL_VERIFICATION_REQUIRED=true; o padrão temporário é false.
- IDs gerados são UUIDs armazenados como String/TEXT; as validações concretas de cada parâmetro variam conforme o controller.
- Datas são serializadas pelo backend; há campos created_at/updated_at no modelo e DTOs com createdAt. Não assumir uma convenção única para todas as respostas.

## Cadastro, sessão e perfil próprio

| Método | Caminho | JWT | Entrada ou função |
|---|---|---|---|
| POST | /api/users | Não | Cadastro: name, email, password |
| POST | /api/users/verify-email | Não | Confirmação: token |
| POST | /api/users/resend-verification | Não | Reenvio: email |
| POST | /api/sessions | Não | Login: email, password |
| POST | /api/sessions/logout | Sim | Revoga a sessão corrente |
| GET | /api/me | Sim | Perfil do próprio usuário |
| PUT | /api/me | Sim | Atualiza campos permitidos do perfil próprio |
| GET | /api/users/history | Sim | Histórico retornado como serviceRequests |
| GET | /api/users/orders | Sim | Solicitações do usuário, retornadas como serviceRequests |
| POST | /api/users/avatar | Sim | Upload de avatar em multipart, campo file |

POST /users valida name com trim, mínimo 3 e máximo 120 caracteres; password entre 8 e 128 caracteres; email válido, normalizado e com domínio exato @aluno.ifce.edu.br. Exemplo fictício de formato:

```json
{
  "name": "Participante de exemplo",
  "email": "participante@aluno.ifce.edu.br",
  "password": "SENHA_A_DEFINIR_LOCALMENTE"
}
```

O endereço é ilustrativo e não representa uma caixa real fornecida para testes. O cadastro retorna 201 com message e requiresEmailVerification=false no modo temporário padrão: não envia confirmação e permite login com e-mail e senha. O domínio exato @aluno.ifce.edu.br continua obrigatório. Com EMAIL_VERIFICATION_REQUIRED=true, a resposta exige confirmação e o fluxo de envio é executado. Domínio inválido retorna 400; duplicidade de e-mail, 409. Com confirmação ativada, se o envio falhar após criar o usuário, a conta permanece pendente; não se deve presumir rollback da criação.

POST /users/verify-email exige token com 64 caracteres hexadecimais minúsculos. Retorna 200 e message na confirmação; token inválido, expirado ou reutilizado é rejeitado. O serviço armazena somente SHA-256 do token e prazo de 30 minutos. O reenvio responde 200 com mensagem genérica; não confirma a existência de uma conta e pode respeitar o intervalo aplicado pelo serviço de envio.

POST /sessions retorna 200 com token. Credenciais incorretas retornam 400. No modo temporário, contas pendentes também podem entrar. Apenas com EMAIL_VERIFICATION_REQUIRED=true, conta sem e-mail verificado recebe 403 com code=EMAIL_NOT_VERIFIED quando o fluxo de envio permite chegar a essa resposta. O servidor também emite cookie refreshToken. Não existe rota de refresh/renovação implementada. Logout retorna 204.

PUT /me aceita name, course, semester, bio, avatar_url, location, response_time e skills (lista de strings). Não aceita alteração de e-mail, role ou senha nesse schema. /me preserva dados próprios e remove hashes de senha/confirmacão e expiração do token de confirmação. Upload aceita PNG/JPEG/WebP por assinatura e tipo, até 10 MB; pode retornar 400 ou 413 para arquivo inválido/excessivo.

## Prestadores e categorias

| Método | Caminho | JWT | Resposta de sucesso |
|---|---|---|---|
| GET | /api/sellers | Não | 200, objeto com sellers |
| GET | /api/sellers/:sellerId | Não | 200, objeto com seller e advertisements |
| GET | /api/categories | Não | 200, lista de categorias |

Os perfis públicos usam allowlist: id, name, avatar_url, bio, location, response_time, skills e created_at. Não expõem email, role, curso, semestre, hashes ou dados de confirmação. A listagem filtra usuários MEMBER; prestador não é um modelo separado do schema. Campos ausentes/opcionais podem ser null. Consulte [public-seller-profile.ts](../backend/src/utils/public-seller-profile.ts).

## Anúncios

| Método | Caminho | JWT | Operação |
|---|---|---|---|
| GET | /api/advertisements | Não | Busca, retorna advertisements |
| GET | /api/advertisements/:advertisementId | Não | Detalhe, retorna advertisement |
| POST | /api/advertisements | Sim | Cria anúncio, retorna 201 sem objeto de resposta |
| POST | /api/advertisements/:advertisementId/requests | Sim | Cria solicitação para o anúncio, retorna 201 |
| PUT | /api/advertisements/:advertisementId | Sim | Edita anúncio próprio, retorna advertisement |
| DELETE | /api/advertisements/:advertisementId | Sim | Exclui anúncio próprio |
| PATCH | /api/advertisements/:advertisementId/toggle-availability | Sim | Alterna ACTIVE/PAUSED do anúncio próprio |
| GET | /api/advertisements/user | Sim | Anúncios do próprio usuário |
| GET | /api/advertisements/:advertisementId/service-requests | Sim | Solicitações permitidas para o ator |

Busca: q e availability são strings opcionais; page é número com mínimo 1 e padrão 1; category é o nome da categoria. O repositório usa páginas de 20 itens. A resposta é um objeto advertisements, sem contrato de total de páginas.

Criação: title entre 3 e 160 caracteres; description entre 20 e 10000; price numérico finito entre 0 e 1000000; categoryId UUID; availability e image opcionais. O autor é obtido do JWT. A operação suporta upload multipart de imagem por meio do utilitário de arquivo. Edição aceita campos opcionais title, description, price, categoryId ou category (compatibilidade) e image, com os limites aplicados pelo controller.

A criação por /advertisements/:advertisementId/requests recebe message com mínimo 1 caractere. A listagem de solicitações do anúncio mostra os registros ao autor e limita outros usuários autenticados aos seus próprios pedidos; não é uma consulta pública irrestrita.

## Solicitações de serviço

| Método | Caminho | JWT | Entrada / sucesso |
|---|---|---|---|
| POST | /api/service-requests | Sim | advertisementId opcional e message; 201 |
| PATCH | /api/service-requests/:serviceRequestId/status | Sim | status; 200 com serviceRequest |
| DELETE | /api/service-requests/:serviceRequestId | Sim | Exclusão autorizada; 204 |

Na rota POST /service-requests, message é obrigatório, com trim, de 1 a 5000 caracteres. O schema permite advertisementId nulo, mas a criação sem anúncio não gera a notificação destinada a um prestador de anúncio. Para a operação normal de contratação de serviço anunciado, forneça o identificador correspondente.

Estados aceitos pelo enum: PENDING, ACCEPTED, IN_PROGRESS, REJECTED, COMPLETED e CANCELLED. A enumeração não permite transições arbitrárias. Prestador pode aceitar/recusar PENDING; solicitante pode cancelar PENDING, iniciar/cancelar ACCEPTED e concluir/cancelar IN_PROGRESS. Ator alheio recebe 403; transição indevida, 400. Solicitar o próprio anúncio é proibido; solicitação ativa duplicada é rejeitada.

## Avaliações

| Método | Caminho | JWT | Operação |
|---|---|---|---|
| GET | /api/advertisements/:advertisementId/reviews | Sim, no escopo do plugin | Retorna reviews do anúncio |
| GET | /api/reviews | Sim | Retorna reviews do avaliador autenticado |
| POST | /api/reviews | Sim | Cria avaliação, retorna 201 |

O hook verifyJWT é registrado no escopo de reviewsRoutes. A ordem textual da declaração de GET /advertisements/:advertisementId/reviews antes do addHook não é uma garantia de acesso público; o plugin compartilha esse hook. O detalhe público de anúncio possui seu próprio caminho para carregar avaliações.

POST /reviews recebe advertisementId UUID, rating inteiro entre 1 e 5 e comment opcional. Exige solicitação COMPLETED do mesmo usuário/anúncio e autor diferente do avaliador. Ausência dessa condição retorna 403; duplicidade do par reviewerId/advertisementId é rejeitada por UNIQUE. Não há serviceRequestId na avaliação persistida; a elegibilidade é verificada pelo controller.

## Notificações e painel

| Método | Caminho | JWT | Operação / sucesso |
|---|---|---|---|
| POST | /api/notifications | Sim | Sempre 403; criação manual de aviso de sistema não permitida |
| GET | /api/notifications/user | Sim | 200, objeto notifications do destinatário autenticado |
| PATCH | /api/notifications/:notificationId/read | Sim | Marca aviso próprio como lido; 200 |
| PATCH | /api/notifications/read/all | Sim | Marca avisos próprios como lidos; 200 |
| DELETE | /api/notifications/:notificationId | Sim | Remove aviso próprio |
| GET | /api/dashboard/stats | Sim | Estatísticas do usuário |
| GET | /api/dashboard/recent-activity | Sim | Atividades recentes do usuário |

GET /notifications/user retorna id, recipientId, type, message, read, createdAt e metadata. As operações de leitura/exclusão conferem o destinatário. As notificações são geradas por ações de domínio autorizadas, não por uma chamada genérica para escolher outro destinatário.

## Mensagens

| Método | Caminho | JWT | Operação / sucesso |
|---|---|---|---|
| GET | /api/messages | Sim | 200 com conversations do usuário |
| GET | /api/messages/:participantId | Sim | 200 com participante e mensagens do par |
| POST | /api/messages | Sim | recipientId e content; 201 com message |
| PATCH | /api/messages/:participantId/read | Sim | Marca recebidas desse participante como lidas; 204 |

POST /messages exige recipientId UUID e content com trim, mínimo 1 e máximo 10000 caracteres. Não permite enviar a si mesmo. O remetente é derivado do JWT. As consultas restringem o histórico ao usuário autenticado e ao participante selecionado. Os DTOs autenticados de participantes incluem id, name, email e avatar_url; não são o mesmo DTO dos perfis públicos.

## Socket.IO

A conexão usa a origem do backend, fora do prefixo /api, com caminho padrão /socket.io. No handshake, envie auth.token com JWT de acesso. O backend valida assinatura e Session; se auth.userId for fornecido, precisa coincidir com sub. Não é necessário escolher salas manualmente: o servidor inclui a conexão na sala do usuário e na sala session:<id>.

| Evento emitido pelo servidor | Uso |
|---|---|
| new_message | Mensagem criada por POST /messages, enviada às salas do remetente e destinatário |
| thread_read | Atualização de leitura enviada ao participante quando mensagens foram marcadas como lidas |
| new_notification | Notificação persistida para o destinatário |

Os tipos de notificação emitidos pelos serviços atuais incluem service_request (criação), service_request_accepted (aceite) e service_request_started (IN_PROGRESS). O teste específico de início está documentado na revisão de 23/11. A inscrição Socket.IO não substitui os endpoints HTTP de criação de mensagens ou solicitação.

## Erros e arquivos estáticos

O handler global retorna JSON com message; validações Zod usam 400 e podem incluir issues. Sessão inválida/expirada recebe 401. Operações proibidas usam 403; recursos ausentes, 404; duplicidade, 409. Upload pode retornar 413; falha de configuração/entrega de e-mail, 503; erros internos não tratados usam 500 com mensagem genérica. Controllers específicos podem usar respostas próprias; não existe envelope único de erro formalizado em OpenAPI.

Arquivos enviados são servidos por **GET /uploads/:arquivo**, fora de /api, com cabeçalhos de proteção definidos em server.ts. Não é uma rota de upload. OPTIONS é atendido pelo hook CORS com 204. CORS HTTP usa CORS_ORIGIN e permite credenciais; não substitui JWT ou autorização de recursos.

Não existe endpoint implementado para Google OAuth, refresh de JWT, redefinição de senha ou processamento de pagamentos. A existência de /users/orders e da entidade Order não comprova integração financeira.

## Validação e atualização

As rotas foram confrontadas com os arquivos routes.ts e seus controllers. Esta edição é documental; não executou novamente os testes da API. Os resultados reais e seus limites estão em [RELATORIO_REVISAO.md](testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md) e [http.json](testes/revisao_estudantes_20261123/evidencias/http.json). Não use tokens reais em exemplos versionados ou em documentação pública.
