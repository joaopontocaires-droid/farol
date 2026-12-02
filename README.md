# Farol · app para celular

Página mínima que transforma o Farol (https://farol-uemg.streamlit.app) num app instalável no celular, com o nome e o
ícone do Farol. Ela só abre o Farol em tela cheia: **não guarda nem mostra nenhum dado**. O acesso continua pedindo a
senha da equipe, como no site.

Instalar:
- **Android (Chrome):** abra o endereço desta página e toque em **Instalar app** (ou menu ⋮ › Adicionar à tela inicial).
- **iPhone (Safari):** abra o endereço, toque em **Compartilhar** › **Adicionar à Tela de Início**.

## Pedidos de divulgação (`demandas/`)

Formulário público da Ascom para as unidades pedirem divulgação: `demandas/index.html` (pedido),
`demandas/consulta.html` (situação pelo protocolo) e `demandas/privacidade.html` (aviso de privacidade e termos de
uso). As páginas não guardam nada: os envios vão direto para o recebedor da Ascom (Google Apps Script), cujo endereço
fica em `demandas/config.js`. Enquanto ele estiver vazio, o formulário mostra "canal em ativação".

O código do Farol fica num repositório privado; este é público só porque a hospedagem gratuita do GitHub Pages exige.
