# CampusFácil

Plataforma de serviços internos da comunidade acadêmica do IFCE, desenvolvida como projeto de TCC. Permite divulgar habilidades, consultar serviços, acompanhar solicitações, trocar mensagens e registrar avaliações.

O cadastro exige endereço com domínio exato @aluno.ifce.edu.br. Temporariamente, a confirmação de e-mail está desativada (`EMAIL_VERIFICATION_REQUIRED=false`, valor padrão), permitindo entrar com e-mail e senha após o cadastro, inclusive em contas pendentes já criadas. Essa validação verifica apenas o domínio informado; não comprova a titularidade da caixa institucional. O sistema não marca esses e-mails como confirmados. A mudança de domínio vale para novos cadastros; não reescreve e-mails de contas existentes.

## Tecnologias

- Frontend: React, TypeScript, Vite, Tailwind CSS e Framer Motion.
- Backend: Fastify, TypeScript, Prisma ORM e PostgreSQL.
- Autenticação: JWT, sessões persistidas e bcrypt.
- Comunicação em tempo real: Socket.IO.
- Temas claro e escuro.

## Requisitos

Node.js 24 e npm, Docker com Docker Compose (ou PostgreSQL local equivalente). VS Code/Cursor é opcional.

## Executar localmente

### Backend

Copie backend/.env.example para backend/.env. Defina uma senha local para o banco, atualize DATABASE_URL com os mesmos dados e gere um segredo aleatório para JWT_SECRET. Nunca publique o arquivo .env.

~~~powershell
cd backend
npm.cmd ci
Copy-Item .env.example .env
# Edite .env antes dos próximos comandos.
docker compose up -d
npx.cmd prisma generate
npx.cmd prisma migrate deploy
npm.cmd run prisma:seed
npm.cmd run dev
~~~

O seed carrega as categorias iniciais e preserva as já existentes, podendo ser repetido sem duplicá-las. A API usa a porta 3333.

Para criar um segredo aleatório, por exemplo:

~~~powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
~~~

### Frontend

Em outro terminal:

~~~powershell
cd frontend
npm.cmd ci
Copy-Item .env.example .env
npm.cmd run dev
~~~

Acesse http://localhost:5173. O frontend usa a API em http://localhost:3333/api.

### Confirmação de e-mail em desenvolvimento

Para reativar a confirmação, configure `EMAIL_VERIFICATION_REQUIRED=true` e reinicie a API. Com `EMAIL_DELIVERY=local`, abra o link verificationUrl do arquivo gerado em backend/.local-mail/. O link expira em 30 minutos e só pode ser usado uma vez. A pasta é privada e não deve ser publicada. Em produção, configure SMTP antes de reativar a exigência. Veja [EMAIL_LOCAL.md](backend/EMAIL_LOCAL.md).

## Compilar e verificar tipos

~~~powershell
cd backend
npm.cmd run typecheck
npm.cmd run build
# Em frontend:
npm.cmd run typecheck
npm.cmd run build
~~~

## Testes e documentação do TCC

O [índice de documentação técnica](docs/README.md) identifica as versões e os resultados de cada rodada. A estrutura atual está em [schema.prisma](backend/prisma/schema.prisma), com o histórico em [prisma/migrations](backend/prisma/migrations).

- [Revisão de 23/11/2026](docs/testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md): 21 testes aprovados após o reteste de instrumentação documentado; cadastro com domínio aluno.ifce.edu.br, proteção de perfis públicos, início de serviço e FK de notificações. A migration foi aplicada somente no banco isolado de testes.
- [Complementação de 18/11/2026](docs/testes/complementar_20261118/RELATORIO_CONSOLIDADO.md): 18 testes complementares de notificação de criação, persistência do tema e responsividade em 1366 × 768.
- [Rodada de 195 testes de 18/11/2026](docs/testes/RELATORIO_TESTES.md): resultados históricos, preservados com suas evidências. Os comandos originais estão em [README_REPRODUCAO.md](docs/testes/README_REPRODUCAO.md).
- [Modelo de banco documentado em 18/11/2026](docs/modelo-banco-tcc/RELATORIO_BANCO.md): análise histórica anterior à FK de notificações. Para representar o estado atual, prevalece o schema do backend.

Essas rodadas não equivalem a uma única reexecução completa da versão atual nem certificam segurança absoluta, acessibilidade ou desempenho na Internet. Os botões Google foram removidos em 23/11/2026, com checagem TypeScript e build do frontend aprovados; os relatórios anteriores preservam o estado testado em suas respectivas datas.

Dependências, credenciais, bancos de teste, links de confirmação, uploads e cópias privadas não fazem parte deste repositório. Os relatórios usam dados fictícios. Os dados de demonstração do banco local não são distribuídos com o código.

## Publicação para demonstração

**Demonstração:** https://campusfacil-tcc.onrender.com/ — **API:** https://campusfacil-tcc-api.onrender.com/api/categories

Consulte [PUBLICACAO_RENDER.md](docs/PUBLICACAO_RENDER.md) e o `render.yaml` para a configuração dos serviços gratuitos. A demonstração permite cadastro e login sem confirmação de e-mail enquanto `EMAIL_VERIFICATION_REQUIRED=false`; SMTP só é necessário ao reativar a confirmação. O PostgreSQL Free expira em 30 dias e os uploads da API Free não são persistentes.
