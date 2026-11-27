# Arquitetura do CampusFácil

Descrição da implementação disponível no repositório em **27/11/2026**. O sistema é uma aplicação web com frontend separado, API Node.js e PostgreSQL. HTTP e Socket.IO compartilham o servidor do backend. Não há arquitetura de microsserviços ou fila de mensagens implementada.

## Visão de componentes

```mermaid
flowchart LR
  Browser["Navegador: React e TypeScript"] -->|"HTTP /api"| HTTP["Fastify: controllers e autorização"]
  Browser <-->|"Socket.IO autenticado"| Socket["Servidor Socket.IO"]
  HTTP --> Services["Serviços de aplicação"]
  Services --> Repos["Repositórios Prisma"]
  Repos --> DB[("PostgreSQL")]
  HTTP -->|"Alguns controllers usam diretamente"| Repos
  HTTP -->|"Uploads"| Files["Arquivos locais /uploads"]
  Services --> Mail["Confirmação de e-mail: SMTP ou caixa local de desenvolvimento"]
  Services -->|"Eventos de domínio"| Socket
  Socket -->|"Validação no handshake"| Session["validSession: consulta de sessão"]
  Session --> DB
```

O diagrama é uma visão de responsabilidades, não uma alegação de separação estrita de camadas: controllers de mensagens, autenticação e parte da validação de avaliações acessam Prisma diretamente.

## Frontend

| Local | Responsabilidade |
|---|---|
| frontend/src/main.tsx | Inicialização React, CSS e ThemeProvider |
| frontend/src/App.tsx | BrowserRouter, rotas e composição de layout |
| frontend/src/pages | Telas de cadastro, login, anúncios, perfil, solicitações, painel e conversas |
| frontend/src/components | Navegação, formulários, tema, ajuda e componentes de apresentação |
| frontend/src/contexts | Estado de autenticação e notificações de interface |
| frontend/src/services | Cliente HTTP e adaptação dos dados da API |
| frontend/src/lib/socket.ts | Interface cliente para Socket.IO |

Vite compila a aplicação. Tailwind CSS e Framer Motion implementam estilos e animações. React Router realiza navegação no navegador; a hospedagem estática precisa de rewrite para index.html nas rotas de aplicação.

O tema é aplicado à classe do elemento raiz com next-themes; a preferência usa campusfacil-theme. O JWT de acesso e o perfil atual ficam, respectivamente, em accessToken e user no localStorage. A proteção de rotas da interface melhora a experiência, mas a autorização efetiva dos recursos é feita no backend.

## Backend

| Local | Responsabilidade |
|---|---|
| backend/src/server.ts | Fastify, plugins, CORS, rotas, arquivos estáticos, Socket.IO e inicialização |
| backend/src/http/controllers | Validação de entrada, resposta HTTP e coordenação de casos de uso |
| backend/src/http/middlewares/verify-jwt.ts | JWT e sessão persistida para rotas protegidas |
| backend/src/services | Cadastro, autenticação, solicitações, avaliações e outras operações |
| backend/src/services/factories | Composição de serviços e suas dependências |
| backend/src/repositories | Contratos de persistência e implementações Prisma; existem alternativas in-memory |
| backend/src/lib/prisma.ts | PrismaClient com adaptador PostgreSQL pg |
| backend/src/utils | Seleção pública de dados, serialização, validação de nomes e imagens |
| backend/prisma | Schema, migrations e seed de categorias |

Zod valida os payloads. JWT usa @fastify/jwt; senhas usam bcryptjs; e-mails usam nodemailer. O build do backend verifica tipos e gera o bundle de inicialização em build/server.js por esbuild. A existência de repositórios in-memory não significa que a API de produção dispense PostgreSQL.

## Persistência

A fonte principal é [backend/prisma/schema.prisma](../backend/prisma/schema.prisma), indicada em [prisma.config.ts](../backend/prisma.config.ts). DATABASE_URL é variável de ambiente; seu valor privado não integra a documentação.

Os nove modelos são User, Advertisement, Category, ServiceRequest, Order, Review, Notification, Message e Session. Advertisement vincula autor e categoria. ServiceRequest vincula solicitante e anúncio opcional. Order tem FK única de solicitação. Review referencia avaliador e anúncio. Message possui duas FKs para User, distinguindo remetente e destinatário. Session e Notification pertencem a User.

A migration mais recente acrescenta FK e índice de Notification.recipientId. Há CHECKs de preço não negativo e nota entre 1 e 5 definidos em SQL, com NOT VALID na migration original. O schema não expressa essas CHECKs; é necessário preservar o histórico de migrations ao reproduzir o banco. Não há tabela Conversation, RefreshToken ou EmailVerification.

## Autenticação e sessões

```mermaid
sequenceDiagram
  participant N as Navegador
  participant A as API
  participant D as PostgreSQL
  N->>A: Cadastro com domínio aluno.ifce.edu.br
  A->>D: User com hash de senha
  alt EMAIL_VERIFICATION_REQUIRED=true
    A->>D: Token de confirmação em hash e expiração
    A-->>N: Exige confirmação por link
    N->>A: Confirma token recebido
    A->>D: Define email_verified_at e limpa token/prazo
  else false (padrão temporário)
    A-->>N: Conta criada; pode entrar com e-mail e senha
  end
  N->>A: Login com e-mail e senha
  A->>D: Cria Session com expiresAt em 24h
  A-->>N: JWT contendo sub e sid
  N->>A: Requisição com JWT
  A->>D: Confere sessão, usuário, expiração e revogação
  A-->>N: Resposta autorizada ou rejeição
```

Session possui id, userId, expiresAt e revokedAt. A tabela não guarda o JWT. validSession exige sid, correspondência com sub, ausência de revogação e expiração futura. Usuário verificado só é exigido com EMAIL_VERIFICATION_REQUIRED=true; o padrão temporário false permite contas pendentes sem marcar seu e-mail como confirmado. Logout define revokedAt, limpa o cookie refreshToken e desconecta a sala da sessão.

O cookie refreshToken é httpOnly, SameSite=lax e secure em produção, mas não há fluxo de renovação implementado. A validação de Socket.IO ocorre no handshake; não foi encontrado temporizador que encerre automaticamente uma conexão já aberta no instante de expiração da sessão. Logout realiza desconexão explícita.

## Comunicação em tempo real

O servidor recebe o JWT em handshake.auth.token, valida usuário e sessão e inclui a conexão em duas salas: a do identificador do usuário e session:<id>. Um userId fornecido no handshake não pode divergir do sub do JWT.

Os eventos de saída usados pelo chat e notificações são new_message, thread_read e new_notification. A persistência das mensagens e notificações ocorre antes da emissão nos caminhos descritos pelos controllers/serviços; a consulta HTTP recupera o histórico ao abrir ou recarregar a tela. Não há fila durável ou garantia de entrega exatamente uma vez entre gravação e emissão; são operações distintas no processo.

## Arquivos e configuração

- Backend local: HOST=127.0.0.1 e PORT=3333 por padrão. A hospedagem configura HOST=0.0.0.0 e fornece PORT.
- Frontend: Vite usa porta 5173; VITE_API_URL seleciona o endereço da API no build ou desenvolvimento.
- CORS HTTP usa a origem configurada em CORS_ORIGIN. O CORS do Socket.IO está configurado separadamente com origin='*'; a conexão ainda exige JWT. CORS não substitui autorização.
- Uploads ficam em backend/uploads, fora do versionamento de arquivos pessoais. Essa persistência depende do disco da hospedagem.
- EMAIL_DELIVERY seleciona caixa local em desenvolvimento ou SMTP. O modo local é proibido em NODE_ENV=production.
- [backend/.env.example](../backend/.env.example) e [frontend/.env.example](../frontend/.env.example) contêm placeholders; nunca devem ser substituídos por credenciais reais no Git.

## Implantação e limitações

[render.yaml](../render.yaml) e [PUBLICACAO_RENDER.md](PUBLICACAO_RENDER.md) descrevem o ambiente de demonstração: frontend estático, backend Node.js e PostgreSQL. A criação desses arquivos e os commits de código não comprovam atualização do banco ou do serviço hospedado. A nova migration foi validada em banco isolado, conforme o relatório da revisão de 23/11.

Não estão implementados Google OAuth, rate limiting, renovação de tokens ou FK de Review para ServiceRequest. Não há integração de pagamento. A seleção pública de prestadores limita campos; endpoints autenticados, como mensagens, possuem DTOs próprios. As decisões pendentes e os testes estão detalhados em [RELATORIO_REVISAO.md](testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md).
