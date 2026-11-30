# 🔧 Correção do Sistema de Pagamento PIX

## Problema
A tela de checkout exibe: **"Erro ao gerar pagamento PIX. Tente novamente."**

## Causa Raiz
A variável de ambiente `MERCADO_PAGO_ACCESS_TOKEN` não está configurada no Vercel. Sem esse token, a função `criarPagamentoPix` não consegue autenticar na API do Mercado Pago e o erro é capturado pelo try/catch no `checkout.ts`.

---

## Passo 1: Obter o Access Token do Mercado Pago

1. Acesse o [painel do Mercado Pago](https://www.mercadopago.com.br/developers/panel)
2. Vá em **Credenciais** > **Acesso de aplicações**
3. Copie o **Access Token** (use credenciais de **TESTE** nesta fase)
   - Formato: `APP_USR-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`

> ⚠️ Nunca exponha esse token no frontend. Ele deve estar apenas nas Environment Variables do servidor (Vercel).

---

## Passo 2: Configurar no Vercel

1. Acesse: https://vercel.com/dashboard
2. Selecione o projeto **DAVI PRODUTOS** (`daviprodutos.vercel.app`)
3. Vá em **Settings > Environment Variables**
4. Adicione as seguintes variáveis:

| Chave | Valor | Ambiente |
|-------|-------|----------|
| `MERCADO_PAGO_ACCESS_TOKEN` | `APP_USR-...` (seu token de teste) | Production, Preview, Development |
| `NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY` | Sua Public Key do MP | Production, Preview, Development |

5. Clique em **Save**

---

## Passo 3: Fazer Redeploy no Vercel

Após salvar as variáveis:

1. No painel do Vercel, vá em **Deployments**
2. Clique nos três pontos (⋮) do deployment mais recente
3. Selecione **Redeploy**

Ou faça um novo push no GitHub para disparar deploy automático.

---

## Passo 4: Testar o Pagamento PIX

1. Acesse: https://daviprodutos.vercel.app/checkout
2. Adicione um produto ao carrinho
3. Preencha endereço e selecione PIX
4. Clique em "Confirmar pedido"
5. O QR Code PIX deve aparecer sem erro

---

## Arquivos envolvidos no sistema de pagamento

| Arquivo | Função |
|---------|--------|
| `src/services/integracoes/pagamento/mercado-pago.ts` | Cliente da API do Mercado Pago (criarPagamentoPix, criarPagamentoCartao, consultarOrder) |
| `src/app/actions/checkout.ts` | Action do servidor que cria o pedido e chama a criação do PIX |
| `src/components/checkout/pagar-pix.tsx` | Componente que exibe o QR Code PIX |
| `src/components/checkout/card-payment-brick.tsx` | Componente para pagamento com cartão (Card Payment Brick) |

---

## Se o erro persistir

Verifique os logs do Vercel:
1. No painel do Vercel, vá em **Functions > Logs**
2. Procure por erros relacionados a "Mercado Pago" ou "checkout"
3. Verifique se o `MERCADO_PAGO_ACCESS_TOKEN` está sendo lido corretamente

Se usar token de **sandbox/teste**, certifique-se de que a conta do Mercado Pago está em modo de teste e que as credenciais são válidas.