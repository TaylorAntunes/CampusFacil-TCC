# Relacionamentos e cardinalidades — CampusFácil

> **Aviso de versão conferido em 25/11/2026:** este documento e a figura/cópia do schema desta pasta representam a análise de **18/11/2026**, anterior à FK de notificações. Para o estado atual, consulte [schema do backend](../../backend/prisma/schema.prisma) e [revisão de 23/11](../testes/revisao_estudantes_20261123/RELATORIO_REVISAO.md). A estrutura histórica e suas evidências foram preservadas.

Fonte principal: schema.prisma copiado nesta pasta. Modelo → tabela física está em RELATORIO_BANCO.md. **0..N** significa zero ou muitos; **0..1**, vínculo opcional único; **1**, exatamente um. O mínimo zero no lado de coleção decorre de não haver obrigação de criar filhos.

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

Há **10 FKs**, duas delas entre User e Message com papéis distintos: **sender / SentMessages** e **receiver / ReceivedMessages**. Não é uma duplicação de entidade; ambos os papéis usam a mesma tabela users. Todos os onUpdate efetivos nas migrations são CASCADE.

## Casos que devem ser desenhados corretamente

- **User–Session:** User 1 para Session 0..N; cada Session exige exatamente um User. FK sessions.userId, não exclusiva; indexada; ON DELETE CASCADE. Session não se relaciona diretamente com Message, Order ou outra entidade.
- **ServiceRequest–Order:** cada Order exige uma ServiceRequest; cada ServiceRequest tem zero ou um Order. O campo orders.serviceRequestId é FK e UNIQUE. Não é uma relação obrigatória 1:1 em ambos os lados.
- **Advertisement–ServiceRequest:** cada anúncio tem zero ou muitas solicitações; cada solicitação pode ter zero ou um anúncio porque advertisementId é anulável. A ação de exclusão atual é CASCADE, não SET NULL; a migration posterior de cascata substitui a de 20251104164659.
- **User–Notification:** NÃO existe FK ou campo @relation. recipientId é String obrigatório, interpretado pelo código como destinatário. O diagrama físico deixa Notification isolada. Não se deve inventar uma relação referencial, cascata de exclusão ou propriedade User.notifications. metadata pode conter IDs, mas JSON não cria FKs.
- **Review:** possui FKs somente para User e Advertisement. Não tem serviceRequestId ou orderId. A checagem de contratação concluída é código do controller, sem relação física adicional.
- **Order:** não tem userId/advertisementId próprios; os participantes e o anúncio são obtidos indiretamente pela ServiceRequest e suas relações.
- Não há tabela Conversation/Chat: o histórico liga Message.senderId e Message.receiverId a User. Não há entidades separadas Seller, Provider, Student, RefreshToken ou EmailVerification.

## Leitura da notação Mermaid

No MODELO_LOGICO.mmd: || representa exatamente um; o| representa zero ou um; o{ representa zero ou muitos. As linhas representam apenas relações confirmadas por FKs. As chaves PK, FK e UK estão anotadas nos atributos; a unicidade composta de Review é explicada em comentário e no relatório. O sufixo ? identifica atributo opcional. Os atributos de navegação do Prisma não são desenhados como colunas.
