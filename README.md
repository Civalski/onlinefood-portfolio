# OnlineFood — demonstração de portfólio

> Uma vitrine técnica fictícia inspirada no fluxo de pedidos de restaurantes. Este repositório não contém o produto operacional, dados reais, infraestrutura ou integrações comerciais.

O produto OnlineFood pode ser conhecido em [onlinefood.com.br](https://onlinefood.com.br). Este repositório público exibe somente uma demonstração de portfólio independente, com dados fictícios.

## O que está demonstrado

- Cardápio responsivo de um restaurante fictício;
- Sacola interativa com cálculo local de subtotal e taxa de entrega;
- Finalização de pedido inteiramente simulada — nada é cobrado, armazenado ou enviado;
- Recorte visual de um painel do lojista com pedidos e itens de cardápio.

## Decisões técnicas

- Next.js App Router, React e TypeScript;
- Dados estáticos locais para uma demonstração reproduzível e sem dependências externas;
- Estado de interface restrito ao navegador; não há autenticação, banco de dados, APIs, webhooks ou variáveis operacionais;
- Layout responsivo com foco em navegação rápida de cardápio em dispositivos móveis.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. As rotas `/demo` e `/admin` apresentam a mesma experiência de portfólio para facilitar uma demonstração.

## Segurança e privacidade

Este projeto foi criado como uma cópia independente, sem histórico do sistema operacional. Não adicione chaves, dados de clientes, integrações, URLs administrativas ou arquivos `.env` a este repositório. Execute `npm run verify` antes de publicar alterações.

## Licença

Consulte [LICENSE](LICENSE). O código está disponível apenas para avaliação de portfólio; não é software livre nem autorizado para reutilização.
