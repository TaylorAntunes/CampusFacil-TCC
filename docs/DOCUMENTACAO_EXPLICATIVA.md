# Documentação explicativa do CampusFácil

Documentação do código disponível no repositório, conferida em **27/11/2026**. O CampusFácil reúne serviços internos da comunidade acadêmica do IFCE: divulgação de habilidades, consulta a anúncios, solicitações, mensagens e avaliações. A plataforma registra os estados das solicitações; não processa pagamentos nem certifica qualidade dos serviços.

## Organização da documentação

- [README principal](../README.md): instalação, execução, builds e configuração inicial.
- [Arquitetura](ARQUITETURA.md): componentes, camadas, comunicação e persistência.
- [API](API.md): rotas HTTP, autenticação, formatos e eventos Socket.IO.
- [Índice técnico](README.md): relatórios atuais e registros históricos.
- [Schema atual](../backend/prisma/schema.prisma) e [migrations](../backend/prisma/migrations): estrutura persistida.

Os documentos descrevem o código, não garantem que a instância hospedada já esteja sincronizada. O envio ao GitHub não executa migrations nem publica automaticamente no Render nesta configuração.

## Cadastro e autenticação

Novos cadastros exigem domínio exato **@aluno.ifce.edu.br**. O serviço normaliza o endereço para minúsculas e remove espaços externos. Não aceita @ifce.edu.br nem subdomínios adicionais. A regra de domínio está no serviço de cadastro; não é uma restrição CHECK do PostgreSQL.

A confirmação está temporariamente desativada por padrão (EMAIL_VERIFICATION_REQUIRED=false): o usuário pode entrar após cadastrar e-mail e senha, e contas pendentes também podem entrar. O filtro confere somente o domínio informado; não comprova titularidade da caixa institucional nem marca o endereço como verificado. Para reativar, configure EMAIL_VERIFICATION_REQUIRED=true e SMTP em produção.

Com a confirmação ativada, o usuário confirma o endereço por um link de uso único, válido por 30 minutos. O banco guarda o hash SHA-256 do token de confirmação, sua expiração e a data de verificação em User. O valor original do token não é armazenado em Session. Em desenvolvimento, os links são gravados em uma caixa de saída local privada; isso não comprova recebimento em uma caixa institucional. Em produção, o envio exige SMTP e proíbe entrega local.

O login compara a senha com o hash bcrypt; só exige e-mail confirmado quando EMAIL_VERIFICATION_REQUIRED=true. Cria uma Session com duração de 24 horas e emite JWT com identificadores de usuário e sessão. Rotas protegidas validam o JWT e a sessão persistida, aplicando a mesma configuração de confirmação. Logout revoga a sessão corrente e desconecta suas conexões Socket.IO. As contas anteriores não têm o e-mail reescrito pela mudança de domínio de cadastro.

As telas não oferecem login ou cadastro Google. Não há integração OAuth implementada.

## Perfis e anúncios

O prestador é um User que publica Advertisement; não existe entidade Seller separada. As rotas públicas de prestadores retornam somente id, name, avatar_url, bio, location, response_time, skills e created_at. Dados próprios, como e-mail e curso, pertencem ao perfil autenticado; não compõem a seleção pública dessas rotas. O detalhe público do anúncio também não devolve o e-mail do autor.

Cada anúncio pertence a um usuário e a uma Category. Contém título, descrição, preço de referência, disponibilidade, data de criação e imagem opcional. A busca aceita texto, categoria, disponibilidade e paginação. Edição, exclusão e alternância de disponibilidade exigem autorização do autor.

As imagens enviadas são arquivos locais servidos em /uploads/. A validação aceita PNG, JPEG e WebP por assinatura e tipo declarado; SVG não é aceito. O limite de arquivo é 10 MB. A hospedagem gratuita com armazenamento efêmero não preserva uploads entre reinícios.

## Solicitações e notificações

Uma ServiceRequest associa o solicitante ao anúncio opcional e registra mensagem, estado e datas. O serviço impede solicitar o próprio anúncio e repetir uma solicitação ativa para o mesmo par usuário/anúncio. O enum admite os estados abaixo, mas o controller e o serviço limitam quem pode realizar cada transição.

| Estado atual | Ator autorizado | Estados seguintes |
|---|---|---|
| PENDING | Prestador | ACCEPTED ou REJECTED |
| PENDING | Solicitante | CANCELLED |
| ACCEPTED | Solicitante | IN_PROGRESS ou CANCELLED |
| IN_PROGRESS | Solicitante | COMPLETED ou CANCELLED |

REJECTED, COMPLETED e CANCELLED não possuem transições de saída nesse serviço. O prestador é identificado pelo autor do anúncio; a regra não equivale a um papel adicional no enum Role.

Notificações são criadas pelas operações autorizadas do sistema. A criação de uma solicitação emite service_request para o prestador; o aceite emite service_request_accepted para o solicitante; o início IN_PROGRESS emite service_request_started para o prestador. O evento de transporte é new_notification. O usuário pode consultar, marcar como lidas e remover suas notificações. A rota de criação manual de avisos retorna 403.

O schema atual relaciona Notification.recipientId a User, com índice e exclusão em cascata. A migration de 23/11 interrompe caso encontre destinatários órfãos, sem apagar ou realocar registros. Sua aplicação foi validada somente em banco isolado de testes.

## Mensagens e avaliações

O chat persiste Message com remetente, destinatário, conteúdo, leitura e data. A interface consulta o histórico por HTTP; Socket.IO entrega atualizações em tempo real. A identidade da conexão é derivada do JWT, e não de um identificador livre escolhido pelo cliente. Não há entidade Conversation: as conversas são agrupamentos de mensagens entre dois usuários.

As rotas autenticadas de mensagens selecionam também o e-mail dos participantes. A proteção dos perfis públicos não significa que o e-mail foi removido de todos os contextos autenticados.

Uma Review relaciona avaliador e anúncio. O controller exige solicitação COMPLETED correspondente e impede autoavaliação. Aceita nota inteira entre 1 e 5; o par avaliador/anúncio é único. Não há FK direta de Review para ServiceRequest: a elegibilidade por conclusão é uma regra da aplicação, e não uma garantia autônoma do banco contra SQL direto.

## Temas, painel e ajuda

O frontend oferece temas claro e escuro, com preferência persistida em localStorage.campusfacil-theme. O painel reúne estatísticas e atividade do usuário. O componente de ajuda é um FAQ com respostas predefinidas; não utiliza modelo generativo nem serviço externo de inteligência artificial.

## Persistência e estado da documentação de banco

O schema atual contém nove modelos: User, Advertisement, Category, ServiceRequest, Order, Review, Notification, Message e Session. Possui 61 atributos escalares persistidos e 11 FKs após a inclusão de destinatário de Notification. Role e RequestStatus são enumerações, não tabelas adicionais.

Order possui vínculo único com ServiceRequest, mas não foi identificado fluxo de criação de Order no backend. Sua existência não comprova processamento de pagamento. A análise em [modelo-banco-tcc](modelo-banco-tcc/RELATORIO_BANCO.md) é histórica, de 18/11, anterior à nova FK; para o modelo atual, prevalece o schema do backend.

## Testes e limites de validação

- [Rodada histórica de 18/11](testes/RELATORIO_TESTES.md): 195 casos registrados.
- [Complementação de 18/11](testes/complementar_20261118/RELATORIO_CONSOLIDADO.md): 18 casos de notificação de criação, tema e responsividade em 1366 × 768.
- [Revisão de 23/11](testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md): 21 casos aprovados no resultado final, incluindo teste específico de IN_PROGRESS e reteste documentado de instrumentação.

Não se trata de uma reexecução única de todos esses casos na versão atual. A criação destes documentos não executou novos testes funcionais nem alterou o banco ou a aplicação.

Permanecem pendentes rate limiting nas rotas sensíveis, revisão do armazenamento do JWT em localStorage, renovação de tokens e decisão sobre Order e o vínculo físico das avaliações. O cookie denominado refreshToken existe, mas não há endpoint de renovação implementado. A entrega real de e-mails e a versão efetiva da hospedagem devem ser verificadas antes de testes públicos com estudantes.

## Fontes do código

As descrições foram confrontadas com [App.tsx](../frontend/src/App.tsx), [main.tsx](../frontend/src/main.tsx), [server.ts](../backend/src/server.ts), [RegisterService](../backend/src/services/register.ts), [verificação de e-mail](../backend/src/services/email-verification.ts), [validação de sessão](../backend/src/services/session.ts), [transições de solicitação](../backend/src/services/update-service-request-status.ts), [controller de avaliações](../backend/src/http/controllers/reviews/create.ts) e [seleção pública de prestadores](../backend/src/utils/public-seller-profile.ts).
