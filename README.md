# Royal Burger

Loja virtual Royal Burger — identidade visual preto carvão, amarelo cheddar, vermelho tomate e creme.

## Desenvolvimento
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Implementado nesta etapa
- Página inicial com hero cinematográfico e chamada principal.
- Identidade responsiva para celular, tablet e desktop.
- Navegação, categorias, campo de busca e estado vazio do cardápio.
- Drawer de carrinho com controle de quantidades.
- Modal de consulta de pedido (interface).
- Seção institucional, animações, efeitos de profundidade e botão de suporte.

## Configurações necessárias para ativar a operação real
O repositório inicial estava praticamente vazio e não continha produtos, preços, ingredientes, banco de dados ou credenciais. Por isso, esta versão não inventa dados comerciais e não simula compras concluídas.

Para concluir a operação real, conectar:
- Cloudflare D1: ID do banco e configuração do Worker.
- Mercado Pago: credenciais de produção (guardar somente em secrets no ambiente, nunca no código).
- WhatsApp oficial da loja.
- Produtos, ingredientes, adicionais, preços, horários, taxas e áreas de entrega fornecidos pela Royal Burger.

Checkout, confirmação de pagamento, pedidos, estoque e painel administrativo ainda precisam ser implementados e validados com essas configurações.