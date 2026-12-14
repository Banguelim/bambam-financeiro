# BAMBAM Financeiro

Vendas e financeiro da BAMBAM BABY: Pedidos, Pedido Novo, Clientes e Contas a Receber.

- Endereço: https://banguelim.github.io/bambam-financeiro/
- Usa o MESMO Firebase do BAMBAM Produção (projeto bambam-ponto). Os dados daqui ficam em `vendas_dados/`.
- O estoque nasce no BAMBAM Produção (`producao_dados/`). Aqui o Pedido Novo só dá baixa no estoque ao concluir um pedido.
- `js/db.js` é uma versão enxuta: só refs, cores e estoque emprestados da produção.
- Quem pode abrir cada tela: `js/acesso.js`.
- Sistema irmão: https://banguelim.github.io/bambam-producao/
