# Modo temporário de cadastro

Desde 27/11/2026, `EMAIL_VERIFICATION_REQUIRED=false` é o padrão. Nesse modo, o cadastro exige `@aluno.ifce.edu.br`, não envia confirmação e permite login com e-mail e senha, inclusive para contas pendentes. Isso valida o domínio informado, sem comprovar a titularidade do e-mail. Para usar o fluxo de confirmação descrito abaixo, defina `EMAIL_VERIFICATION_REQUIRED=true` e reinicie a API. Em produção, configure SMTP antes de reativá-lo.

## Com confirmação ativada

Novas contas e contas anteriores sem confirmação precisam confirmar o e-mail antes de entrar. Em modo dev/test, os links são gravados em backend/.local-mail/*.json. Abra o verificationUrl localmente. Os links têm validade de 30 minutos, uso único e só o hash é salvo no banco. Não publique essa pasta nem envie os arquivos para terceiros.

O modo local foi solicitado para desenvolvimento; ele não comprova entrega em caixa de correio real. Em produção, configure EMAIL_DELIVERY=smtp, SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD e SMTP_FROM. O modo local é bloqueado quando NODE_ENV=production.

As sessões anteriores à migração serão invalidadas. Na tela de login, solicite a confirmação para contas já existentes. Nenhuma conta será marcada como verificada automaticamente.

