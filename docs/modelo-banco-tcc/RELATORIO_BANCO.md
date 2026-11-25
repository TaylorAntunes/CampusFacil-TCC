# Modelo lógico atualizado do banco — CampusFácil

> **Aviso de versão conferido em 25/11/2026:** este documento e a figura/cópia do schema desta pasta representam a análise de **18/11/2026**, anterior à FK de notificações. Para o estado atual, consulte [schema do backend](../../backend/prisma/schema.prisma) e [revisão de 23/11](../testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md). A estrutura histórica e suas evidências foram preservadas.

Análise documental em **18/11/2026**, fuso America/Sao_Paulo. Fonte principal: **backend/prisma/schema.prisma**, selecionado por backend/prisma.config.ts. Prisma instalado: **7.6.0**; provider **postgresql**. A cópia schema.prisma é idêntica em bytes; SHA-256 **aaea112a805bafddbbd0b290c6ab120ae9a7673c52a91708260dec785f77114d**.

## Escopo e limites

Foram lidos o schema atual, as **17 migrations**, os controllers/serviços de autenticação, o cliente de autenticação e os pontos de uso das relações. **Não houve conexão com banco local ou hospedado, leitura de usuários, execução de migrations, alteração de dados ou código da aplicação.** Portanto, este relatório confirma o modelo declarado no repositório e o efeito estrutural previsto das migrations, não o estado efetivo de uma instância do PostgreSQL. Nenhum dado pessoal, segredo ou token real é distribuído.

O comando Prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script apenas gerou DDL offline para comparação; o SQL não foi aplicado. Foi fornecida URL sentinela na porta local 1. A análise estática reconheceu todas as instruções das migrations. Comandos, DDL, catálogos reconstruídos e hashes estão em evidencias/.

## Inventário confirmado no schema

**9 modelos**, **61 campos persistidos**, **9 PKs**, **10 FKs**, **5 índices UNIQUE além das PKs**, **1 índice comum explicitamente declarado** e **2 enumerações**. Os índices das PKs são implícitos no PostgreSQL e não entram na contagem de índices UNIQUE adicionais. Relações de navegação não são colunas adicionais.

| Modelo Prisma | Tabela física (@@map) | Função |
|---|---|---|
| User | users | Usuários, perfil acadêmico e dados de verificação de e-mail. |
| Advertisement | advertisements | Anúncios de serviços, publicados por um usuário e vinculados a uma categoria. |
| Category | categories | Categorias de serviços. |
| ServiceRequest | service_requests | Solicitações de serviço feitas por usuários; o vínculo com anúncio é opcional no schema. |
| Order | orders | Registro vinculado de forma única a uma solicitação. Não contém valor, status, pagador ou dados de transação. |
| Review | reviews | Avaliações de anúncios, identificadas por avaliador; uma avaliação por par avaliador/anúncio. |
| Notification | notifications | Avisos com destinatário e metadados. O destinatário é um identificador escalar, sem relação ORM/FK. |
| Message | messages | Mensagens diretas entre dois usuários: remetente e destinatário. |
| Session | sessions | Sessões de autenticação, com usuário, expiração e eventual revogação. |

**PK de todas as entidades:** id, tipo Prisma String, geração @default(uuid()). O DDL usa TEXT, não o tipo nativo UUID. A função uuid() é executada pelo Prisma; as migrations não definem DEFAULT gen_random_uuid() no banco. Inserções SQL diretas devem fornecer o id.

## Tipos, presença e valores padrão

String corresponde a TEXT; DateTime a TIMESTAMP(3) sem fuso; Decimal a DECIMAL(65,30); Int a INTEGER; Boolean a BOOLEAN; Json a JSONB; String[] a TEXT[]. Os tipos físicos foram conferidos na DDL gerada pelo Prisma instalado e nas migrations. Não há @db.VarChar, @db.Uuid, limite de tamanho textual ou precisão personalizada de preço no schema.

O marcador ? permite NULL. Campos sem ? são obrigatórios no modelo, salvo a ressalva física da lista skills. Coleções de relações podem estar vazias e não representam colunas. @default(now()) se torna CURRENT_TIMESTAMP. @updatedAt é mantido pelo Prisma, não por trigger ou DEFAULT SQL; atualizações SQL diretas não fazem essa manutenção automaticamente.

### Enumerações

- **Role:** ADMIN, MEMBER; padrão de User.role: MEMBER.
- **RequestStatus:** PENDING, ACCEPTED, IN_PROGRESS, REJECTED, COMPLETED, CANCELLED; padrão de ServiceRequest.status: PENDING.

Advertisement.availability e Notification.type são String, não enumerações. Não foi criada enumeração para representar valores observados na aplicação.

## Dicionário de dados completo

### User — tabela `users`

Usuários, perfil acadêmico e dados de verificação de e-mail.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `name` | `String` | `TEXT` | Obrigatório | `—` |
| `email` | `String` | `TEXT` | Obrigatório | `@unique` |
| `password_hash` | `String` | `TEXT` | Obrigatório | `—` |
| `email_verified_at` | `DateTime?` | `TIMESTAMP(3)` | Opcional (NULL) | `—` |
| `verification_token_hash` | `String?` | `TEXT` | Opcional (NULL) | `@unique` |
| `verification_expires_at` | `DateTime?` | `TIMESTAMP(3)` | Opcional (NULL) | `—` |
| `course` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `semester` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `bio` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `avatar_url` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `location` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `response_time` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `skills` | `String[]` | `TEXT[]` | Lista (ver ressalva física de skills) | `@default([])` |
| `role` | `Role` | `Role` | Obrigatório | `@default(MEMBER)` |
| `created_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |

**Campos de relação do Prisma (não são colunas):** `sessions: Session[]`; `advertisements: Advertisement[]`; `requests: ServiceRequest[]`; `reviews: Review[]`; `sentMessages: Message[]` — `@relation("SentMessages")`; `receivedMessages: Message[]` — `@relation("ReceivedMessages")`.

**Declarações do modelo:** `@@map("users")`.

### Advertisement — tabela `advertisements`

Anúncios de serviços, publicados por um usuário e vinculados a uma categoria.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `title` | `String` | `TEXT` | Obrigatório | `—` |
| `description` | `String` | `TEXT` | Obrigatório | `—` |
| `price` | `Decimal` | `DECIMAL(65,30)` | Obrigatório | `—` |
| `image` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `availability` | `String` | `TEXT` | Obrigatório | `—` |
| `created_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |
| `authorId` | `String` | `TEXT` | Obrigatório | `—` |
| `categoryId` | `String` | `TEXT` | Obrigatório | `—` |

**Campos de relação do Prisma (não são colunas):** `author: User` — `@relation(fields: [authorId], references: [id], onDelete: Cascade)`; `requests: ServiceRequest[]`; `reviews: Review[]`; `category: Category` — `@relation(fields: [categoryId], references: [id])`.

**Declarações do modelo:** `@@map("advertisements")`.

### Category — tabela `categories`

Categorias de serviços.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `name` | `String` | `TEXT` | Obrigatório | `@unique` |

**Campos de relação do Prisma (não são colunas):** `advertisements: Advertisement[]`.

**Declarações do modelo:** `@@map("categories")`.

### ServiceRequest — tabela `service_requests`

Solicitações de serviço feitas por usuários; o vínculo com anúncio é opcional no schema.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `status` | `RequestStatus` | `RequestStatus` | Obrigatório | `@default(PENDING)` |
| `created_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |
| `updated_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@updatedAt` |
| `advertisementId` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `requesterId` | `String` | `TEXT` | Obrigatório | `—` |
| `message` | `String?` | `TEXT` | Opcional (NULL) | `—` |

**Campos de relação do Prisma (não são colunas):** `advertisement: Advertisement?` — `@relation(fields: [advertisementId], references: [id], onDelete: Cascade)`; `requester: User` — `@relation(fields: [requesterId], references: [id], onDelete: Cascade)`; `order: Order?`.

**Declarações do modelo:** `@@map("service_requests")`.

### Order — tabela `orders`

Registro vinculado de forma única a uma solicitação. Não contém valor, status, pagador ou dados de transação.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `createdAt` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |
| `updatedAt` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@updatedAt` |
| `serviceRequestId` | `String` | `TEXT` | Obrigatório | `@unique` |

**Campos de relação do Prisma (não são colunas):** `serviceRequest: ServiceRequest` — `@relation(fields: [serviceRequestId], references: [id], onDelete: Cascade)`.

**Declarações do modelo:** `@@map("orders")`.

### Review — tabela `reviews`

Avaliações de anúncios, identificadas por avaliador; uma avaliação por par avaliador/anúncio.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `rating` | `Int` | `INTEGER` | Obrigatório | `—` |
| `comment` | `String?` | `TEXT` | Opcional (NULL) | `—` |
| `created_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |
| `advertisementId` | `String` | `TEXT` | Obrigatório | `—` |
| `reviewerId` | `String` | `TEXT` | Obrigatório | `—` |

**Campos de relação do Prisma (não são colunas):** `advertisement: Advertisement` — `@relation(fields: [advertisementId], references: [id], onDelete: Cascade)`; `reviewer: User` — `@relation(fields: [reviewerId], references: [id], onDelete: Cascade)`.

**Declarações do modelo:** `@@unique([reviewerId, advertisementId])`; `@@map("reviews")`.

### Notification — tabela `notifications`

Avisos com destinatário e metadados. O destinatário é um identificador escalar, sem relação ORM/FK.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `recipientId` | `String` | `TEXT` | Obrigatório | `—` |
| `type` | `String` | `TEXT` | Obrigatório | `—` |
| `message` | `String` | `TEXT` | Obrigatório | `—` |
| `read` | `Boolean` | `BOOLEAN` | Obrigatório | `@default(false)` |
| `created_at` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |
| `metadata` | `Json?` | `JSONB` | Opcional (NULL) | `—` |

**Campos de relação do Prisma (não são colunas):** nenhum.

**Declarações do modelo:** `@@map("notifications")`.

### Message — tabela `messages`

Mensagens diretas entre dois usuários: remetente e destinatário.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `senderId` | `String` | `TEXT` | Obrigatório | `—` |
| `receiverId` | `String` | `TEXT` | Obrigatório | `—` |
| `content` | `String` | `TEXT` | Obrigatório | `—` |
| `read` | `Boolean` | `BOOLEAN` | Obrigatório | `@default(false)` |
| `createdAt` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `@default(now())` |

**Campos de relação do Prisma (não são colunas):** `sender: User` — `@relation("SentMessages", fields: [senderId], references: [id], onDelete: Cascade)`; `receiver: User` — `@relation("ReceivedMessages", fields: [receiverId], references: [id], onDelete: Cascade)`.

**Declarações do modelo:** `@@map("messages")`.

### Session — tabela `sessions`

Sessões de autenticação, com usuário, expiração e eventual revogação.

| Campo persistido | Tipo Prisma | Tipo PostgreSQL | Presença no schema | Restrições e padrão no Prisma |
|---|---|---|---|---|
| `id` | `String` | `TEXT` | Obrigatório | `@id @default(uuid())` |
| `userId` | `String` | `TEXT` | Obrigatório | `—` |
| `expiresAt` | `DateTime` | `TIMESTAMP(3)` | Obrigatório | `—` |
| `revokedAt` | `DateTime?` | `TIMESTAMP(3)` | Opcional (NULL) | `—` |

**Campos de relação do Prisma (não são colunas):** `user: User` — `@relation(fields: [userId], references: [id], onDelete: Cascade)`.

**Declarações do modelo:** `@@index([userId])`; `@@map("sessions")`.


## Chaves, índices e unicidade

Cada tabela possui sua PK id, nomeada <tabela>_pkey. Índices adicionais confirmados no schema e no histórico:

| Nome | Tabela | Colunas | Tipo |
|---|---|---|---|
| users_email_key | users | email | UNIQUE |
| categories_name_key | categories | name | UNIQUE |
| orders_serviceRequestId_key | orders | serviceRequestId | UNIQUE |
| reviews_reviewerId_advertisementId_key | reviews | reviewerId, advertisementId | UNIQUE |
| users_verification_token_hash_key | users | verification_token_hash | UNIQUE |
| sessions_userId_idx | sessions | userId | INDEX |

Review tem unicidade **do par** (reviewerId, advertisementId), não unicidade individual de cada FK. Session.userId não é único, permitindo várias sessões por usuário. O hash de verificação é UNIQUE e anulável: múltiplos usuários podem permanecer com NULL; o schema não impõe NOT NULL a esse campo. Não há índices explícitos em Message.senderId/receiverId ou Notification.recipientId; uma FK, por si só, não declara índice no lado filho.

A coluna email é TEXT com índice UNIQUE comum, sem CITEXT nem índice de lower(email). A normalização de maiúsculas/minúsculas é responsabilidade do código atual, e não uma regra adicional no schema. Também não há CHECK para expiresAt maior que a data atual, para revokedAt posterior à criação da sessão ou para manter apenas uma sessão ativa por usuário.

## Relacionamentos confirmados

| Origem (pai) | Destino (filho) | Por pai | Por filho | FK | Exclusão |
|---|---|---|---|---|---|
| User | Advertisement | 0..N | 1 | Advertisement.authorId → User.id | Cascade |
| Category | Advertisement | 0..N | 1 | Advertisement.categoryId → Category.id | Restrict |
| Advertisement | ServiceRequest | 0..N | 0..1 | ServiceRequest.advertisementId → Advertisement.id | Cascade |
| User | ServiceRequest | 0..N | 1 | ServiceRequest.requesterId → User.id | Cascade |
| ServiceRequest | Order | 0..1 | 1 | Order.serviceRequestId → ServiceRequest.id | Cascade |
| Advertisement | Review | 0..N | 1 | Review.advertisementId → Advertisement.id | Cascade |
| User | Review | 0..N | 1 | Review.reviewerId → User.id | Cascade |
| User | Message | 0..N | 1 | Message.senderId → User.id | Cascade |
| User | Message | 0..N | 1 | Message.receiverId → User.id | Cascade |
| User | Session | 0..N | 1 | Session.userId → User.id | Cascade |

Detalhamento em RELACIONAMENTOS.md. **Notification não possui relacionamento referencial com User**, apesar do nome recipientId. metadata é JSON opcional sem chaves estrangeiras. Nenhuma FK direta liga Review a ServiceRequest/Order ou Session a entidades além de User.

## Sessões e autenticação

### Confirmado no schema

A entidade real é **Session**, mapeada para **sessions**, com quatro campos persistidos e uma relação de navegação:

| Campo | Papel |
|---|---|
| id | String, PK, @default(uuid()); identificador da sessão |
| userId | String obrigatório; FK para users.id; índice sessions_userId_idx |
| expiresAt | DateTime obrigatório, sem padrão no schema |
| revokedAt | DateTime opcional; NULL representa ausência de data de revogação |
| user | Relação obrigatória de navegação com User; não é coluna |

São quatro colunas: id, userId, expiresAt e revokedAt. A linha user acima é uma relação ORM, não um quinto atributo persistido. Não há createdAt, updatedAt, refreshToken, accessToken, tokenHash, IP, dispositivo ou userAgent em Session. Não adicionar esses atributos ao modelo do TCC.

User.sessions é a coleção inversa, não persistida. Um usuário pode ter 0..N sessões; cada sessão tem exatamente um usuário. ON DELETE CASCADE e ON UPDATE CASCADE; nenhum outro relacionamento de Session existe.

### Observado no código, não definido pelo schema

1. POST /api/sessions valida a senha com bcrypt e exige User.email_verified_at preenchido. Emite uma nova Session com expiresAt calculado como agora + **24 horas**. O prazo não é um DEFAULT nem CHECK do banco.
2. O JWT de acesso contém **sub = User.id** e **sid = Session.id**; a assinatura usa segredo de ambiente e a expiração padrão do servidor é 24h. Não há coluna com o JWT bruto ou hash do JWT na tabela sessions.
3. validSession consulta simultaneamente id=sid, userId=sub, revokedAt=NULL, expiresAt maior que agora e usuário com e-mail verificado. verifyJWT combina a validação criptográfica com essa consulta para HTTP. O handshake Socket.IO também chama validSession.
4. Logout atualiza revokedAt da sessão do usuário e desconecta a sala Socket.IO session:<id>; limpa o cookie refreshToken. Não elimina o registro de Session nem revoga automaticamente todas as sessões do usuário.
5. O backend também emite JWT denominado **refreshToken**, colocado em cookie httpOnly, sameSite=lax e secure em produção, com expiração JWT de 24h. Esse JWT contém sub, mas **não sid**; não é armazenado na tabela Session. Não foi encontrado endpoint de renovação de token nas rotas atuais. Portanto, não descrever rotação de refresh tokens, renovação automática ou uma tabela RefreshToken como funcionalidades implementadas. É um ponto de implementação incompleta a registrar, sem modificar o código.
6. O frontend armazena o JWT de acesso em localStorage.accessToken e o perfil em localStorage.user. O banco não armazena esses valores de localStorage. O relatório não inclui valores reais.
7. Não foi encontrada rotina automática de limpeza de sessões vencidas ou revogadas. O controle de expiração ocorre na consulta, não em TTL do PostgreSQL. O middleware de Socket.IO apresentado valida no handshake; este código não mostra um temporizador periódico para desconectar uma conexão já aberta ao vencer expiresAt. Logout provoca desconexão explícita.

### Confirmação de e-mail — User, não Session

O schema inclui User.email_verified_at, verification_token_hash (opcional e UNIQUE) e verification_expires_at. O serviço gera token aleatório de 32 bytes e armazena SHA-256 no campo verification_token_hash; o valor original vai ao link de confirmação, não a uma coluna Session. O prazo no código é 30 minutos. A confirmação exige hash correspondente, prazo futuro e ausência de verificação anterior; preenche email_verified_at e limpa hash/prazo. Não existe entidade EmailVerification separada.

O hash de senha em User.password_hash é bcrypt com custo 12 no cadastro. O domínio @ifce.edu.br e a normalização do e-mail para minúsculas são regras de código em RegisterService, **não CHECKs do banco**. O schema não garante sozinho titularidade, domínio ou formato do e-mail.

## Consistência: schema versus migrations

Comparação realizada a partir das migrations do repositório, **sem validar o catálogo de um banco em execução**. Resultado mecânico: **0 diferenças em tabelas/colunas/tipos/nulabilidade/defaults/PKs/índices/FKs e conjuntos de valores enum**, desconsiderando ordenação de colunas e ordem de enum. Consulte COMPARACAO_SCHEMA_MIGRATIONS.json e os dois catálogos para reprodução da comparação.

### Divergências e ressalvas encontradas

1. **Duas CHECKs existem somente no SQL das migrations:** advertisements_price_nonnegative, price >= 0; reviews_rating_range, rating BETWEEN 1 AND 5. Foram criadas na migration 20261118090000_security_sessions_and_constraints com **NOT VALID**. O schema atual não expressa essas duas restrições; uma criação do banco baseada somente no schema não as reproduz. NOT VALID dispensa a validação inicial dos registros existentes; a restrição continua sendo aplicada a novas inserções e atualizações pertinentes. A validação posterior e a conformidade dos dados antigos não foram verificadas.
2. **Ordem do enum RequestStatus:** no schema, IN_PROGRESS está entre ACCEPTED e REJECTED; no histórico SQL, IN_PROGRESS foi acrescentado ao final, após CANCELLED. O conjunto de valores é idêntico, mas a ordem de comparação do enum PostgreSQL pode diferir de uma recriação baseada no schema. Não foi observada migração de reordenação; nenhuma foi executada.
3. **User.skills:** no schema é String[] @default([]). Tanto a migration quanto a DDL gerada pelo Prisma instalado criam TEXT[] DEFAULT ARRAY[]::TEXT[] **sem NOT NULL**. Não é uma divergência entre os dois DDLs, mas uma diferença entre a expectativa de lista no cliente e a restrição física: SQL direto pode gravar NULL. Não afirmar que há uma CHECK que proíbe elementos NULL; nenhuma foi encontrada nas migrations.
4. **Notification.recipientId sem FK:** schema e migrations concordam nessa ausência; não é drift entre fontes. É um vínculo lógico observado no código, sem integridade referencial ou cascata garantidas no banco. A exclusão de User pode deixar avisos sem destinatário correspondente.
5. A migration 20251104203307_fix_request_status_enum está vazia; a alteração real do enum ocorre em 20251104205515_fix_request_status_enum. Nomes das migrations não substituem sua leitura.
6. A migration 20251111190059_add_avatar_url_to_user também acrescenta Message.read. O atributo está presente no schema atual; não há omissão.
7. A migration 20251104164659 torna advertisementId opcional e usa SET NULL, mas a migration posterior 20251106134744 troca essa ação para CASCADE. A comparação considerou o efeito acumulado, evitando apresentar a ação antiga como atual.

### Regras apenas da aplicação e limites do modelo

- O controller de Review exige solicitação COMPLETED para o mesmo anúncio/avaliador e impede avaliação do próprio serviço; a FK de Review não aponta para essa solicitação.
- O serviço de solicitações controla quem pode realizar transições e impede solicitação do próprio anúncio/duplicidade ativa. Essas regras não aparecem como CHECK/UNIQUE adicional no schema.
- Order está definido e migrado, mas a busca textual em backend/src não encontrou chamadas prisma.order ou um fluxo de criação de Order. Não afirmar que essa tabela prova processamento de pagamento. Seu papel estrutural se limita ao vínculo único com ServiceRequest.
- User.role tem ADMIN/MEMBER; o papel de prestador é exercido por User como autor de Advertisement. Não criar entidades específicas de prestador/aluno ou professor sem fonte.
- Não foi encontrado modelo de redefinição de senha, pagamento, conversa ou blacklist de JWT. A revogação de acesso usa Session.revokedAt.

## Orientação para a figura do TCC

Use MODELO_LOGICO.mmd e MODELO_LOGICO.png. O diagrama contém cada entidade uma vez, seus atributos escalares e relações confirmadas por FK; Notification permanece isolada e a ausência de FK é informada em nota. Role e RequestStatus são tipos enum, não tabelas. Campos relacionais de navegação não foram repetidos como atributos físicos.

O dicionário de dados é a referência completa para atributos, opcionalidade e regras. Os tipos no diagrama são Prisma, e os tipos PostgreSQL constam nas tabelas deste relatório. A figura tem apresentação em tema claro para impressão, com moldura A4 e saída vetorial complementar quando gerada.

Texto sugerido, restrito ao código confirmado: “O modelo lógico do CampusFácil é composto por nove entidades persistidas. A autenticação associa cada usuário a zero ou mais sessões, registrando identificador, expiração e eventual revogação. O token de acesso referencia a sessão pelo identificador sid; a tabela de sessões não armazena o JWT. As notificações utilizam um identificador de destinatário sem chave estrangeira declarada no modelo atual.”

## Fontes e reprodução

Arquivos principais e hashes em evidencias/FONTES.json; migrations copiadas em evidencias/migrations/. A geração do SQL foi somente offline. A documentação não inclui .env, credenciais ou registros de usuários.

Referências auxiliares (não substituem o código): [Prisma Schema Reference](https://docs.prisma.io/docs/orm/reference/prisma-schema-reference) — distinção entre uuid/@updatedAt do cliente e defaults SQL; [Mermaid ER](https://mermaid.js.org/syntax/entityRelationshipDiagram.html) — notação de cardinalidade e chaves. Os tipos concretos e resultados acima foram extraídos do Prisma 7.6 instalado e das migrations deste projeto.

Para a semântica de SQL, consulte também [PostgreSQL 16 — ALTER TABLE / NOT VALID](https://www.postgresql.org/docs/16/sql-altertable.html) e [PostgreSQL 16 — enum e ordenação](https://www.postgresql.org/docs/16/datatype-enum.html).
