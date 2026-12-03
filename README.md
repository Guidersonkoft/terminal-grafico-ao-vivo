# Terminal Gráfico Ao Vivo

Terminal web estático, mobile-first e PWA focado em análise gráfica em tempo real com **TradingView** e execução ágil no **MetaTrader 5** (Desktop + iPhone).

- **URL de Produção:** https://terminal-grafico-ao-vivo.vercel.app/
- **Repositório GitHub:** https://github.com/Guidersonkoft/terminal-grafico-ao-vivo

## Recursos

- **Modo Multi-Tela (`1 Tela` | `2 Telas`):** Análise simultânea HTF + LTF (ex.: `H4` + `M15`), lado a lado no desktop e empilhado no celular.
- **Tempo de Expiração das Velas + Alerta Sonoro:** Cronômetro ao vivo na barra superior e na escala do TradingView, com mudança de cor nos segundos finais e bipe opcional aos `10s` e no fechamento.
- **Sessão de Mercado em Tempo Real:** Indicador `Ásia`, `Londres`, `LDN + NY` e `Nova York` em horário de Brasília (`BRT`).
- **Barra Dinâmica & Watchlist Sincronizada:** Edite sua watchlist na aba `Painéis` e os atalhos da barra superior atualizam automaticamente.
- **Personalização Completa (`⚙ Personalizar`):** Presets em 1 clique (`SMC Clean`, `Dark Pro`, `ICT Dark Azul`, `Light Clássico`), cores de candles (corpo/borda/pavio), fundo sólido ou gradiente, grade, escala, crosshair, detalhes, calendário e indicadores padrão (`EMA`, `SMA`, `VWAP`, `RSI`, `MACD`, `Bollinger`, `ATR`).
- **Calculadora MT5 Pro:** Cálculo **Por Pips/Pts** ou **Por Preço (BUY/SELL)** com Risk:Reward configurável (`1:2` a `1:5` ou customizado), **Copiar Lote** e **Copiar TP** direto para o MT5.
- **Sincronização PC ↔ iPhone + PWA Offline Shell:** Gere um link `#cfg=...` ou exporte/importe JSON para espelhar seu setup no iPhone, com `manifest.json` e Service Worker (`sw.js`).

## Instalar no iPhone como App (PWA)

1. Abra **https://terminal-grafico-ao-vivo.vercel.app/** no **Safari**.
2. Toque em **Compartilhar** e selecione **Adicionar à Tela de Início**.
