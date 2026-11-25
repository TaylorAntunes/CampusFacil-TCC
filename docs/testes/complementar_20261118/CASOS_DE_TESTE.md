# Casos complementares — CT196 a CT213

## CT196 — Notificação ao iniciar solicitação de serviço

- Requisito: RF09
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Abrir prestador e solicitante em contextos independentes; solicitar anúncio pelo formulário; observar sino/lista e frame WebSocket; consultar API/banco; recarregar prestador.
- Critério de aprovação: Solicitação via UI retorna 201; prestador recebe new_notification e aviso sem reload; registro não lido pertence ao prestador, referencia solicitação/anúncio e permanece após reload; solicitante não recebe aviso de prestador.
- Resultado: **aprovado**
- Duração: **14,670 s**
- Início UTC: 2026-11-18T18:43:01.735Z; fim UTC: 2026-11-18T18:43:16.404Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT196-prestador-antes.png](evidencias/capturas/CT196-prestador-antes.png), [CT196-prestador-recebimento-tempo-real.png](evidencias/capturas/CT196-prestador-recebimento-tempo-real.png), [CT196-solicitante-enviada.png](evidencias/capturas/CT196-solicitante-enviada.png), [CT196-prestador-apos-reload.png](evidencias/capturas/CT196-prestador-apos-reload.png)

Resultado obtido:

```json
{
  "notification": {
    "id": "5c850b51-e476-4721-afef-0de7ff97db00",
    "recipientId": "dc6855ab-4eb8-4a09-a41e-5b18c6706098",
    "type": "service_request",
    "message": "Você recebeu uma nova solicitação de serviço para o anúncio \"Monitoria acadêmica complementar RF09\".",
    "read": false,
    "metadata": {
      "advertisementId": "2b75be3f-9107-46d1-a06b-12841d14f526",
      "serviceRequestId": "2f86a5f0-c96a-4daf-9cf0-dddeaf1e24e2"
    }
  },
  "serviceRequest": {
    "id": "2f86a5f0-c96a-4daf-9cf0-dddeaf1e24e2",
    "status": "PENDING"
  },
  "websocketReceived": true,
  "withoutReload": true,
  "persistedAfterReload": true,
  "liveShot": "evidencias/capturas/CT196-prestador-recebimento-tempo-real.png"
}
```

## CT197 — Persistência do tema escuro após recarregar e navegar

- Requisito: RF11
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Iniciar contexto claro; ativar escuro pela UI; recarregar; navegar por links entre telas e abrir perfil/chat/painel/solicitações com sessão real pré-carregada; recarregar todas.
- Critério de aprovação: Seleção pelo botão persiste como dark no armazenamento e na classe raiz após reload e navegação SPA/full entre telas públicas e autenticadas.
- Resultado: **aprovado**
- Duração: **17,090 s**
- Início UTC: 2026-11-18T18:43:16.487Z; fim UTC: 2026-11-18T18:43:33.577Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT197-escuro-1.png](evidencias/capturas/CT197-escuro-1.png), [CT197-escuro-2.png](evidencias/capturas/CT197-escuro-2.png), [CT197-escuro-3.png](evidencias/capturas/CT197-escuro-3.png), [CT197-escuro-4.png](evidencias/capturas/CT197-escuro-4.png), [CT197-escuro-5.png](evidencias/capturas/CT197-escuro-5.png), [CT197-escuro-6.png](evidencias/capturas/CT197-escuro-6.png), [CT197-escuro-7.png](evidencias/capturas/CT197-escuro-7.png), [CT197-escuro-8.png](evidencias/capturas/CT197-escuro-8.png), [CT197-escuro-9.png](evidencias/capturas/CT197-escuro-9.png), [CT197-escuro-10.png](evidencias/capturas/CT197-escuro-10.png), [CT197-escuro-11.png](evidencias/capturas/CT197-escuro-11.png), [CT197-escuro-12.png](evidencias/capturas/CT197-escuro-12.png), [CT197-escuro-13.png](evidencias/capturas/CT197-escuro-13.png)

Resultado obtido:

```json
{
  "states": [
    {
      "step": "início após reload",
      "url": "/",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "cadastro SPA",
      "url": "/register",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "cadastro reload",
      "url": "/register",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "login SPA",
      "url": "/login",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "explorar SPA",
      "url": "/explore",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "perfil navegação",
      "url": "/seller/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "perfil reload",
      "url": "/seller/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "chat navegação",
      "url": "/conversas/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "chat reload",
      "url": "/conversas/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "painel navegação",
      "url": "/dashboard",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "painel reload",
      "url": "/dashboard",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "solicitacoes navegação",
      "url": "/meus-pedidos",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    },
    {
      "step": "solicitacoes reload",
      "url": "/meus-pedidos",
      "stored": "dark",
      "classes": "dark",
      "background": "rgb(10, 10, 10)"
    }
  ]
}
```

## CT198 — inicio 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,714 s**
- Início UTC: 2026-11-18T18:43:33.582Z; fim UTC: 2026-11-18T18:43:36.296Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT198-inicio-1366-light.png](evidencias/capturas/CT198-inicio-1366-light.png), [CT198-inicio-1366-light-pagina-inteira.png](evidencias/capturas/CT198-inicio-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Encontre e ofereça serviços na comunidade acadêmica.",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 235,
    "y": 327,
    "width": 896,
    "height": 360
  },
  "jsErrors": [],
  "route": "/",
  "theme": "light"
}
```

## CT199 — cadastro 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,099 s**
- Início UTC: 2026-11-18T18:43:36.300Z; fim UTC: 2026-11-18T18:43:38.399Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT199-cadastro-1366-light.png](evidencias/capturas/CT199-cadastro-1366-light.png), [CT199-cadastro-1366-light-pagina-inteira.png](evidencias/capturas/CT199-cadastro-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Criar conta",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 492,
    "y": 708,
    "width": 382,
    "height": 60
  },
  "jsErrors": [],
  "route": "/register",
  "theme": "light"
}
```

## CT200 — login 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,083 s**
- Início UTC: 2026-11-18T18:43:38.402Z; fim UTC: 2026-11-18T18:43:40.485Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT200-login-1366-light.png](evidencias/capturas/CT200-login-1366-light.png), [CT200-login-1366-light-pagina-inteira.png](evidencias/capturas/CT200-login-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Entrar na sua conta",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 492,
    "y": 589,
    "width": 382,
    "height": 60
  },
  "jsErrors": [],
  "route": "/login",
  "theme": "light"
}
```

## CT201 — explorar 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,661 s**
- Início UTC: 2026-11-18T18:43:40.490Z; fim UTC: 2026-11-18T18:43:43.151Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT201-explorar-1366-light.png](evidencias/capturas/CT201-explorar-1366-light.png), [CT201-explorar-1366-light-pagina-inteira.png](evidencias/capturas/CT201-explorar-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Explorar serviços",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 987,
    "y": 123,
    "width": 320,
    "height": 44
  },
  "jsErrors": [],
  "route": "/explore",
  "theme": "light"
}
```

## CT202 — perfil 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,100 s**
- Início UTC: 2026-11-18T18:43:43.154Z; fim UTC: 2026-11-18T18:43:45.254Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT202-perfil-1366-light.png](evidencias/capturas/CT202-perfil-1366-light.png), [CT202-perfil-1366-light-pagina-inteira.png](evidencias/capturas/CT202-perfil-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Teste Prestador",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 84,
    "y": 298,
    "width": 238,
    "height": 32
  },
  "jsErrors": [],
  "route": "/seller/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
  "theme": "light"
}
```

## CT203 — chat 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,065 s**
- Início UTC: 2026-11-18T18:43:45.258Z; fim UTC: 2026-11-18T18:43:47.324Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT203-chat-1366-light.png](evidencias/capturas/CT203-chat-1366-light.png), [CT203-chat-1366-light-pagina-inteira.png](evidencias/capturas/CT203-chat-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Participantes e mensagens",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 461,
    "y": 694,
    "width": 752,
    "height": 28
  },
  "jsErrors": [],
  "route": "/conversas/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
  "theme": "light"
}
```

## CT204 — painel 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,381 s**
- Início UTC: 2026-11-18T18:43:47.329Z; fim UTC: 2026-11-18T18:43:49.710Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT204-painel-1366-light.png](evidencias/capturas/CT204-painel-1366-light.png), [CT204-painel-1366-light-pagina-inteira.png](evidencias/capturas/CT204-painel-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Teste Solicitante",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 59,
    "y": 141,
    "width": 188.953125,
    "height": 32
  },
  "jsErrors": [],
  "route": "/dashboard",
  "theme": "light"
}
```

## CT205 — solicitacoes 1366x768 light

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,160 s**
- Início UTC: 2026-11-18T18:43:49.720Z; fim UTC: 2026-11-18T18:43:51.881Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT205-solicitacoes-1366-light.png](evidencias/capturas/CT205-solicitacoes-1366-light.png), [CT205-solicitacoes-1366-light-pagina-inteira.png](evidencias/capturas/CT205-solicitacoes-1366-light-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "light",
    "stored": "light",
    "heading": "Minhas solicitações",
    "bodyBackground": "rgb(248, 250, 251)",
    "bodyColor": "rgb(20, 28, 46)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 131,
    "y": 129,
    "width": 492.71875,
    "height": 36
  },
  "jsErrors": [],
  "route": "/meus-pedidos",
  "theme": "light"
}
```

## CT206 — inicio 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,418 s**
- Início UTC: 2026-11-18T18:43:51.885Z; fim UTC: 2026-11-18T18:43:54.303Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT206-inicio-1366-dark.png](evidencias/capturas/CT206-inicio-1366-dark.png), [CT206-inicio-1366-dark-pagina-inteira.png](evidencias/capturas/CT206-inicio-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Encontre e ofereça serviços na comunidade acadêmica.",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 235,
    "y": 327,
    "width": 896,
    "height": 360
  },
  "jsErrors": [],
  "route": "/",
  "theme": "dark"
}
```

## CT207 — cadastro 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **1,865 s**
- Início UTC: 2026-11-18T18:43:54.307Z; fim UTC: 2026-11-18T18:43:56.172Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT207-cadastro-1366-dark.png](evidencias/capturas/CT207-cadastro-1366-dark.png), [CT207-cadastro-1366-dark-pagina-inteira.png](evidencias/capturas/CT207-cadastro-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Criar conta",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 492,
    "y": 708,
    "width": 382,
    "height": 60
  },
  "jsErrors": [],
  "route": "/register",
  "theme": "dark"
}
```

## CT208 — login 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **1,975 s**
- Início UTC: 2026-11-18T18:43:56.176Z; fim UTC: 2026-11-18T18:43:58.152Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT208-login-1366-dark.png](evidencias/capturas/CT208-login-1366-dark.png), [CT208-login-1366-dark-pagina-inteira.png](evidencias/capturas/CT208-login-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Entrar na sua conta",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 492,
    "y": 589,
    "width": 382,
    "height": 60
  },
  "jsErrors": [],
  "route": "/login",
  "theme": "dark"
}
```

## CT209 — explorar 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,529 s**
- Início UTC: 2026-11-18T18:43:58.156Z; fim UTC: 2026-11-18T18:44:00.685Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT209-explorar-1366-dark.png](evidencias/capturas/CT209-explorar-1366-dark.png), [CT209-explorar-1366-dark-pagina-inteira.png](evidencias/capturas/CT209-explorar-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Explorar serviços",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 987,
    "y": 123,
    "width": 320,
    "height": 44
  },
  "jsErrors": [],
  "route": "/explore",
  "theme": "dark"
}
```

## CT210 — perfil 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,129 s**
- Início UTC: 2026-11-18T18:44:00.692Z; fim UTC: 2026-11-18T18:44:02.821Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT210-perfil-1366-dark.png](evidencias/capturas/CT210-perfil-1366-dark.png), [CT210-perfil-1366-dark-pagina-inteira.png](evidencias/capturas/CT210-perfil-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Teste Prestador",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 84,
    "y": 298,
    "width": 238,
    "height": 32
  },
  "jsErrors": [],
  "route": "/seller/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
  "theme": "dark"
}
```

## CT211 — chat 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,167 s**
- Início UTC: 2026-11-18T18:44:02.825Z; fim UTC: 2026-11-18T18:44:04.992Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT211-chat-1366-dark.png](evidencias/capturas/CT211-chat-1366-dark.png), [CT211-chat-1366-dark-pagina-inteira.png](evidencias/capturas/CT211-chat-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Participantes e mensagens",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 461,
    "y": 694,
    "width": 752,
    "height": 28
  },
  "jsErrors": [],
  "route": "/conversas/dc6855ab-4eb8-4a09-a41e-5b18c6706098",
  "theme": "dark"
}
```

## CT212 — painel 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,355 s**
- Início UTC: 2026-11-18T18:44:04.997Z; fim UTC: 2026-11-18T18:44:07.352Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT212-painel-1366-dark.png](evidencias/capturas/CT212-painel-1366-dark.png), [CT212-painel-1366-dark-pagina-inteira.png](evidencias/capturas/CT212-painel-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Teste Solicitante",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 59,
    "y": 141,
    "width": 188.953125,
    "height": 32
  },
  "jsErrors": [],
  "route": "/dashboard",
  "theme": "dark"
}
```

## CT213 — solicitacoes 1366x768 dark

- Requisito: RNF03
- Pré-condições: Chromium real; frontend e backend atuais copiados; PostgreSQL exclusivo; contas fictícias confirmadas na caixa local; viewport 1366 × 768 e DPR 1.
- Procedimento: Contexto independente; sessão real pré-carregada somente em perfil/chat/painel/solicitações; abrir rota, medir geometria e cores computadas, verificar controle e capturar.
- Critério de aprovação: Viewport 1366×768 DPR1; rota e conteúdo específico carregados, tema correto, sem erro JS nem rolagem horizontal; controles principais visíveis ao rolar; compositor do chat dentro da tela. PNG da viewport e da página inteira.
- Resultado: **aprovado**
- Duração: **2,149 s**
- Início UTC: 2026-11-18T18:44:07.359Z; fim UTC: 2026-11-18T18:44:09.508Z
- Evidências: [http.json](evidencias/http.json), [browser.json](evidencias/browser.json), [socket.json](evidencias/socket.json), [CT213-solicitacoes-1366-dark.png](evidencias/capturas/CT213-solicitacoes-1366-dark.png), [CT213-solicitacoes-1366-dark-pagina-inteira.png](evidencias/capturas/CT213-solicitacoes-1366-dark-pagina-inteira.png)

Resultado obtido:

```json
{
  "layout": {
    "width": 1366,
    "height": 768,
    "dpr": 1,
    "scrollWidth": 1366,
    "bodyWidth": 1366,
    "theme": "dark",
    "stored": "dark",
    "heading": "Minhas solicitações",
    "bodyBackground": "rgb(10, 10, 10)",
    "bodyColor": "rgb(237, 242, 247)",
    "mainVisible": true,
    "overflow": []
  },
  "criticalControl": {
    "x": 131,
    "y": 129,
    "width": 492.71875,
    "height": 36
  },
  "jsErrors": [],
  "route": "/meus-pedidos",
  "theme": "dark"
}
```
