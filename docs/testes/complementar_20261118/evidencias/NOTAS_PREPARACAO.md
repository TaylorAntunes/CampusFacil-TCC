# Ocorrências de preparação e encerramento

As seguintes ocorrências pertencem à infraestrutura e aos scripts do ensaio, não foram classificadas como falhas do CampusFácil:

1. A tentativa de criar junction para reutilizar node_modules retornou EPERM. Foram usadas cópias dos arquivos. Uma cópia inicial via Copy-Item demorou e foi complementada por robocopy. Durante a finalização, Copy-Item informou arquivo nativo lightningcss em uso pelo Vite; os comandos de inicialização e os testes executaram normalmente. O processo de cópia foi encerrado ao final. As fontes da aplicação não foram editadas.
2. A primeira inicialização do frontend ocorreu antes de vite.js terminar de ser copiado, retornando MODULE_NOT_FOUND. Após a cópia, Vite v6.4.1 iniciou normalmente em 127.0.0.1:5274.
3. A tentativa inicial de preparar a conta recebeu HTTP 201, mas a busca da caixa local comparava e-mail com maiúsculas; o backend grava em minúsculas. Nenhum CT foi executado nessa tentativa. A comparação do script foi corrigida e a execução definitiva criou outro par de contas. Logs preservados em preparacao_tentativa_1/.
4. A execução definitiva terminou com 18 casos e exit 0. Os serviços backend e Vite foram encerrados pelo executor com Ctrl+C após a inspeção. O código 1 de encerramento dos serviços decorre da interrupção controlada, não de falha de caso.
5. O arquivo evidencias/interrupcao.log da raiz foi preservado da primeira preparação. Ele não indica interrupção da execução definitiva; confira as datas e evidencias/execucao.json, execucao.log e os 18 resultados.
6. Tentativas de executar os aliases python/py da Microsoft Store não estavam disponíveis. As folhas de contato foram geradas com System.Drawing, a partir dos PNGs reais. Isso não alterou as capturas originais.

As mensagens de console/about:blank e os recursos externos bloqueados estão quantificados e contextualizados no relatório consolidado. O banco isolado foi preservado e não houve remoção de banco, alteração de conta real ou acesso à demonstração pública.
