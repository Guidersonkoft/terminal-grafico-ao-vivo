'use strict';

const STORAGE_KEY = 'terminal_grafico_ao_vivo_v2';
const LEGACY_STORAGE_KEY = 'terminal_grafico_ao_vivo_v1';
const DEFAULT_SYMBOL = 'OANDA:XAUUSD';

const INTERVAL_SECONDS = {
  '1': 60,
  '5': 300,
  '15': 900,
  '30': 1800,
  '60': 3600,
  '240': 14400,
  D: 86400
};

const INTERVAL_LABELS = {
  '1': 'M1',
  '5': 'M5',
  '15': 'M15',
  '30': 'M30',
  '60': 'H1',
  '240': 'H4',
  D: '1D'
};

const DEFAULT_WATCHLIST = [
  'OANDA:XAUUSD',
  'PEPPERSTONE:NAS100',
  'OANDA:GBPJPY',
  'OANDA:EURAUD',
  'OANDA:USDCAD',
  'OANDA:EURUSD',
  'OANDA:GBPUSD',
  'OANDA:USDJPY',
  'BINANCE:BTCUSDT'
];

const CHART_PRESETS = {
  smc_clean: {
    theme: 'dark',
    style: '1',
    bgType: 'solid',
    bgColor: '#eaedf2',
    bgGradientEnd: '#d8dee9',
    showGrid: false,
    gridColor: '#c5ccd8',
    gridOpacity: 25,
    scaleTextColor: '#131722',
    crosshairColor: '#5d6577',
    upColor: '#ffffff',
    downColor: '#131722',
    borderUpColor: '#131722',
    borderDownColor: '#131722',
    wickUpColor: '#131722',
    wickDownColor: '#131722',
    drawBorder: true,
    drawWick: true,
    showCountdown: true,
    showPriceLine: true,
    hideVolume: true,
    withDateRanges: true,
    showWatchlist: true,
    showDetails: true,
    showCalendar: true,
    showHotlist: false,
    showTopToolbar: true,
    showSideToolbar: true,
    showLegend: true
  },
  dark_pro: {
    theme: 'dark',
    style: '1',
    bgType: 'solid',
    bgColor: '#0b0e11',
    bgGradientEnd: '#151921',
    showGrid: true,
    gridColor: '#2a2e39',
    gridOpacity: 30,
    scaleTextColor: '#9aa4b8',
    crosshairColor: '#758696',
    upColor: '#089981',
    downColor: '#f23645',
    borderUpColor: '#089981',
    borderDownColor: '#f23645',
    wickUpColor: '#089981',
    wickDownColor: '#f23645',
    drawBorder: true,
    drawWick: true,
    showCountdown: true,
    showPriceLine: true,
    hideVolume: false,
    withDateRanges: true,
    showWatchlist: true,
    showDetails: true,
    showCalendar: true,
    showHotlist: false,
    showTopToolbar: true,
    showSideToolbar: true,
    showLegend: true
  },
  ict_mono: {
    theme: 'dark',
    style: '1',
    bgType: 'solid',
    bgColor: '#131722',
    bgGradientEnd: '#0b0e11',
    showGrid: false,
    gridColor: '#2a2e39',
    gridOpacity: 20,
    scaleTextColor: '#b2b5be',
    crosshairColor: '#787b86',
    upColor: '#d1d4dc',
    downColor: '#2962ff',
    borderUpColor: '#d1d4dc',
    borderDownColor: '#2962ff',
    wickUpColor: '#d1d4dc',
    wickDownColor: '#2962ff',
    drawBorder: true,
    drawWick: true,
    showCountdown: true,
    showPriceLine: true,
    hideVolume: true,
    withDateRanges: true,
    showWatchlist: true,
    showDetails: true,
    showCalendar: true,
    showHotlist: false,
    showTopToolbar: true,
    showSideToolbar: true,
    showLegend: true
  },
  light_classic: {
    theme: 'light',
    style: '1',
    bgType: 'solid',
    bgColor: '#ffffff',
    bgGradientEnd: '#f1f5f9',
    showGrid: true,
    gridColor: '#d6dce6',
    gridOpacity: 40,
    scaleTextColor: '#131722',
    crosshairColor: '#64748b',
    upColor: '#089981',
    downColor: '#f23645',
    borderUpColor: '#089981',
    borderDownColor: '#f23645',
    wickUpColor: '#089981',
    wickDownColor: '#f23645',
    drawBorder: true,
    drawWick: true,
    showCountdown: true,
    showPriceLine: true,
    hideVolume: false,
    withDateRanges: true,
    showWatchlist: true,
    showDetails: true,
    showCalendar: true,
    showHotlist: false,
    showTopToolbar: true,
    showSideToolbar: true,
    showLegend: true
  }
};

const PRESETS = {
  xau_pips: {
    label: 'XAUUSD (Pip 0.10 = $10)',
    pointValue: 10,
    pipSize: 0.1,
    decimals: 2,
    unitLabel: 'pips',
    lotUnit: 'lotes'
  },
  xau_usd: {
    label: 'XAUUSD (Ponto $1.00 = $100)',
    pointValue: 100,
    pipSize: 1,
    decimals: 2,
    unitLabel: 'pts ($1)',
    lotUnit: 'lotes'
  },
  nas100: {
    label: 'NAS100 ($1/pt)',
    pointValue: 1,
    pipSize: 1,
    decimals: 1,
    unitLabel: 'pts',
    lotUnit: 'contratos'
  },
  forex_usd: {
    label: 'Forex Pares USD ($10/pip)',
    pointValue: 10,
    pipSize: 0.0001,
    decimals: 5,
    unitLabel: 'pips',
    lotUnit: 'lotes'
  },
  forex_jpy: {
    label: 'Forex USDJPY / GBPJPY (~$6.60/pip)',
    pointValue: 6.6,
    pipSize: 0.01,
    decimals: 3,
    unitLabel: 'pips',
    lotUnit: 'lotes'
  },
  mnq: {
    label: 'MNQ Micro ($2/pt)',
    pointValue: 2,
    pipSize: 1,
    decimals: 2,
    unitLabel: 'pts',
    lotUnit: 'contratos'
  },
  btcusdt: {
    label: 'BTCUSDT ($1/pt)',
    pointValue: 1,
    pipSize: 1,
    decimals: 1,
    unitLabel: 'pts',
    lotUnit: 'BTC'
  }
};

function createDefaultChartSettings() {
  return {
    ...CHART_PRESETS.smc_clean,
    studies: [],
    watchlist: [...DEFAULT_WATCHLIST]
  };
}

const DEFAULT_STATE = {
  symbol: DEFAULT_SYMBOL,
  interval: '15',
  secondaryInterval: '240',
  layoutMode: 'single',
  soundAlert: false,
  presetKey: 'xau_pips',
  calcMode: 'distance',
  tradeDirection: 'buy',
  balance: 1000,
  riskPercent: 1,
  stopDistance: 20,
  entryPrice: 3728.5,
  stopPrice: 3726.5,
  pointValue: 10,
  riskReward: 3,
  barCollapsed: false,
  chartPreset: 'smc_clean',
  chart: createDefaultChartSettings()
};

function padTwo(value) {
  return String(value).padStart(2, '0');
}

function hexToRgba(hex, alpha = 1) {
  const cleaned = String(hex || '').replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return `rgba(42, 46, 57, ${alpha})`;
  }
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const safeAlpha = Math.max(0, Math.min(1, Number.isFinite(alpha) ? alpha : 1));
  return `rgba(${r}, ${g}, ${b}, ${Number(safeAlpha.toFixed(2))})`;
}

function parseWatchlist(raw) {
  if (Array.isArray(raw)) {
    const cleaned = raw.map((item) => String(item).trim()).filter(Boolean);
    return cleaned.length ? cleaned : [...DEFAULT_WATCHLIST];
  }
  const list = String(raw || '')
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length ? list : [...DEFAULT_WATCHLIST];
}

function inferSymbolMeta(fullSymbol) {
  const clean = String(fullSymbol || DEFAULT_SYMBOL).trim() || DEFAULT_SYMBOL;
  const label = clean.includes(':') ? clean.split(':').slice(1).join(':') : clean;
  const upper = label.toUpperCase();

  let presetKey = 'forex_usd';
  if (upper.includes('XAU')) {
    presetKey = 'xau_pips';
  } else if (upper.includes('MNQ')) {
    presetKey = 'mnq';
  } else if (
    upper.includes('NAS100') ||
    upper.includes('US100') ||
    upper.includes('US30') ||
    upper.includes('SPX') ||
    upper.includes('NDX')
  ) {
    presetKey = 'nas100';
  } else if (upper.includes('JPY')) {
    presetKey = 'forex_jpy';
  } else if (upper.includes('BTC') || upper.includes('ETH') || upper.includes('SOL')) {
    presetKey = 'btcusdt';
  }

  return { symbol: clean, label, presetKey };
}

function getMarketSession(nowMs = Date.now()) {
  const date = new Date(nowMs);
  const utcDay = date.getUTCDay();
  const utcHour = date.getUTCHours();

  // Horário de Brasília (UTC-3)
  const brtDate = new Date(nowMs - 3 * 3600 * 1000);
  const brtTime = `${padTwo(brtDate.getUTCHours())}:${padTwo(brtDate.getUTCMinutes())}`;

  const isWeekend =
    utcDay === 6 ||
    (utcDay === 5 && utcHour >= 21) ||
    (utcDay === 0 && utcHour < 22);

  if (isWeekend) {
    return { id: 'weekend', label: 'Fim de Semana', tone: 'quiet', brtTime };
  }
  if (utcHour >= 12 && utcHour < 16) {
    return { id: 'overlap', label: 'LDN + NY', tone: 'overlap', brtTime };
  }
  if (utcHour >= 7 && utcHour < 12) {
    return { id: 'london', label: 'Londres', tone: 'active', brtTime };
  }
  if (utcHour >= 16 && utcHour < 21) {
    return { id: 'ny', label: 'Nova York', tone: 'active', brtTime };
  }
  if (utcHour >= 0 && utcHour < 7) {
    return { id: 'asia', label: 'Ásia', tone: 'asia', brtTime };
  }
  return { id: 'rollover', label: 'Rollover', tone: 'quiet', brtTime };
}

/**
 * Monta o objeto de configuração completo para `new TradingView.widget(...)`.
 * @param {typeof DEFAULT_STATE} state
 * @param {object} [options]
 */
function buildTradingViewConfig(state, options = {}) {
  const defaults = createDefaultChartSettings();
  const cfg = {
    ...defaults,
    ...(state && state.chart ? state.chart : {})
  };
  const isSecondary = Boolean(options.isSecondary);

  const gridRgba = cfg.showGrid
    ? hexToRgba(cfg.gridColor, (Number(cfg.gridOpacity) || 0) / 100)
    : 'rgba(0, 0, 0, 0)';

  const overrides = {
    'paneProperties.backgroundType': cfg.bgType === 'gradient' ? 'gradient' : 'solid',
    'paneProperties.background': cfg.bgColor,
    'paneProperties.vertGridProperties.color': gridRgba,
    'paneProperties.horzGridProperties.color': gridRgba,
    'paneProperties.crossHairProperties.color': cfg.crosshairColor,
    'scalesProperties.textColor': cfg.scaleTextColor,
    'scalesProperties.backgroundColor': cfg.bgColor,
    'mainSeriesProperties.showCountdown': Boolean(cfg.showCountdown),
    'mainSeriesProperties.showPriceLine': Boolean(cfg.showPriceLine),

    'mainSeriesProperties.candleStyle.upColor': cfg.upColor,
    'mainSeriesProperties.candleStyle.downColor': cfg.downColor,
    'mainSeriesProperties.candleStyle.drawBorder': Boolean(cfg.drawBorder),
    'mainSeriesProperties.candleStyle.borderUpColor': cfg.borderUpColor,
    'mainSeriesProperties.candleStyle.borderDownColor': cfg.borderDownColor,
    'mainSeriesProperties.candleStyle.drawWick': Boolean(cfg.drawWick),
    'mainSeriesProperties.candleStyle.wickUpColor': cfg.wickUpColor,
    'mainSeriesProperties.candleStyle.wickDownColor': cfg.wickDownColor,

    'mainSeriesProperties.hollowCandleStyle.upColor': cfg.upColor,
    'mainSeriesProperties.hollowCandleStyle.downColor': cfg.downColor,
    'mainSeriesProperties.hollowCandleStyle.drawBorder': Boolean(cfg.drawBorder),
    'mainSeriesProperties.hollowCandleStyle.borderUpColor': cfg.borderUpColor,
    'mainSeriesProperties.hollowCandleStyle.borderDownColor': cfg.borderDownColor,
    'mainSeriesProperties.hollowCandleStyle.drawWick': Boolean(cfg.drawWick),
    'mainSeriesProperties.hollowCandleStyle.wickUpColor': cfg.wickUpColor,
    'mainSeriesProperties.hollowCandleStyle.wickDownColor': cfg.wickDownColor,

    'mainSeriesProperties.haStyle.upColor': cfg.upColor,
    'mainSeriesProperties.haStyle.downColor': cfg.downColor,
    'mainSeriesProperties.haStyle.drawBorder': Boolean(cfg.drawBorder),
    'mainSeriesProperties.haStyle.borderUpColor': cfg.borderUpColor,
    'mainSeriesProperties.haStyle.borderDownColor': cfg.borderDownColor,
    'mainSeriesProperties.haStyle.drawWick': Boolean(cfg.drawWick),
    'mainSeriesProperties.haStyle.wickUpColor': cfg.wickUpColor,
    'mainSeriesProperties.haStyle.wickDownColor': cfg.wickDownColor
  };

  if (cfg.bgType === 'gradient') {
    overrides['paneProperties.backgroundGradientStartColor'] = cfg.bgColor;
    overrides['paneProperties.backgroundGradientEndColor'] = cfg.bgGradientEnd;
  }

  const widgetConfig = {
    container_id: options.containerId || 'tv_chart_container',
    autosize: true,
    symbol: (state && state.symbol) || DEFAULT_SYMBOL,
    interval: options.interval || (state && state.interval) || '15',
    timezone: 'America/Sao_Paulo',
    theme: cfg.theme === 'light' ? 'light' : 'dark',
    style: String(cfg.style || '1'),
    locale: 'br',
    backgroundColor: cfg.bgColor,
    gridColor: gridRgba,
    allow_symbol_change: true,
    hide_top_toolbar: !cfg.showTopToolbar,
    hide_side_toolbar: !cfg.showSideToolbar,
    hide_legend: !cfg.showLegend,
    hide_volume: Boolean(cfg.hideVolume),
    withdateranges: Boolean(cfg.withDateRanges),
    details: isSecondary ? false : Boolean(cfg.showDetails),
    hotlist: isSecondary ? false : Boolean(cfg.showHotlist),
    calendar: isSecondary ? false : Boolean(cfg.showCalendar),
    enable_publishing: false,
    save_image: true,
    studies: Array.isArray(cfg.studies) ? cfg.studies : [],
    disabled_features: [],
    overrides
  };

  if (!isSecondary && cfg.showWatchlist) {
    widgetConfig.watchlist = parseWatchlist(cfg.watchlist);
  }

  return widgetConfig;
}

/**
 * Calcula o tempo restante para o fechamento da vela atual no timeframe ativo.
 * @param {string} interval
 * @param {number} [nowMs=Date.now()]
 */
function getCandleCountdown(interval, nowMs = Date.now()) {
  const periodSeconds = INTERVAL_SECONDS[interval] || 900;
  const nowSec = Math.floor(nowMs / 1000);
  const remainingSeconds = periodSeconds - (nowSec % periodSeconds);
  const epochIndex = Math.floor(nowSec / periodSeconds);

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const formatted =
    remainingSeconds >= 3600 || periodSeconds > 3600
      ? `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`
      : `${padTwo(minutes)}:${padTwo(seconds)}`;

  let urgency = 'normal';
  if (remainingSeconds <= 10) {
    urgency = 'urgent';
  } else if (
    (periodSeconds >= 300 && remainingSeconds <= 60) ||
    (periodSeconds === 60 && remainingSeconds <= 15)
  ) {
    urgency = 'warning';
  }

  return {
    remainingSeconds,
    periodSeconds,
    epochIndex,
    formatted,
    urgency
  };
}

/**
 * Calcula risco em $, tamanho de lote MT5 e alvo para o Risk:Reward escolhido.
 * @param {object} params
 */
function calculateRisk({ balance, riskPercent, stopDistance, pointValue, riskReward = 3 }) {
  const safeBalance = Number.isFinite(balance) && balance > 0 ? balance : 0;
  const safeRisk = Number.isFinite(riskPercent) && riskPercent > 0 ? riskPercent : 0;
  const safeStop = Number.isFinite(stopDistance) && stopDistance > 0 ? stopDistance : 0;
  const safePointValue = Number.isFinite(pointValue) && pointValue > 0 ? pointValue : 0;
  const safeRR = Number.isFinite(riskReward) && riskReward > 0 ? riskReward : 3;

  const riskUsd = safeBalance * (safeRisk / 100);
  const profitUsd = riskUsd * safeRR;
  const targetDistance = safeStop * safeRR;
  const lotSize =
    safeStop > 0 && safePointValue > 0 ? riskUsd / (safeStop * safePointValue) : 0;

  return {
    riskUsd,
    profitUsd,
    targetDistance,
    lotSize
  };
}

/**
 * Calcula distância de stop, lote e Take Profit exato a partir de preços de Entrada/SL.
 */
function calculatePriceTrade({
  balance,
  riskPercent,
  entryPrice,
  stopPrice,
  direction = 'buy',
  pointValue,
  pipSize = 0.1,
  riskReward = 3
}) {
  const safeBalance = Number.isFinite(balance) && balance > 0 ? balance : 0;
  const safeRisk = Number.isFinite(riskPercent) && riskPercent > 0 ? riskPercent : 0;
  const safeRR = Number.isFinite(riskReward) && riskReward > 0 ? riskReward : 3;
  const safePipSize = Number.isFinite(pipSize) && pipSize > 0 ? pipSize : 1;
  const riskUsd = safeBalance * (safeRisk / 100);

  if (!Number.isFinite(entryPrice) || entryPrice <= 0 || !Number.isFinite(stopPrice) || stopPrice <= 0) {
    return {
      valid: false,
      error: 'Informe preços válidos para Entrada e Stop Loss.',
      riskUsd,
      profitUsd: 0,
      stopDistance: 0,
      targetDistance: 0,
      lotSize: 0,
      takeProfitPrice: null
    };
  }

  const isBuy = direction !== 'sell';
  if (isBuy && entryPrice <= stopPrice) {
    return {
      valid: false,
      error: 'Na Compra (BUY), a Entrada deve ser maior que o Stop Loss.',
      riskUsd,
      profitUsd: 0,
      stopDistance: 0,
      targetDistance: 0,
      lotSize: 0,
      takeProfitPrice: null
    };
  }
  if (!isBuy && stopPrice <= entryPrice) {
    return {
      valid: false,
      error: 'Na Venda (SELL), o Stop Loss deve ser maior que a Entrada.',
      riskUsd,
      profitUsd: 0,
      stopDistance: 0,
      targetDistance: 0,
      lotSize: 0,
      takeProfitPrice: null
    };
  }

  const priceDiff = Math.abs(entryPrice - stopPrice);
  const stopDistance = priceDiff / safePipSize;
  const base = calculateRisk({
    balance,
    riskPercent,
    stopDistance,
    pointValue,
    riskReward: safeRR
  });

  const takeProfitPrice = isBuy
    ? entryPrice + priceDiff * safeRR
    : entryPrice - priceDiff * safeRR;

  return {
    valid: true,
    error: '',
    ...base,
    stopDistance,
    takeProfitPrice
  };
}

function toBase64Utf8(str) {
  if (typeof TextEncoder !== 'undefined' && typeof btoa === 'function') {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  return Buffer.from(str, 'utf8').toString('base64');
}

function fromBase64Utf8(b64) {
  if (typeof TextDecoder !== 'undefined' && typeof atob === 'function') {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(b64, 'base64').toString('utf8');
}

function extractShareableProfile(state) {
  return {
    symbol: state.symbol,
    interval: state.interval,
    secondaryInterval: state.secondaryInterval,
    layoutMode: state.layoutMode,
    soundAlert: state.soundAlert,
    presetKey: state.presetKey,
    calcMode: state.calcMode,
    tradeDirection: state.tradeDirection,
    balance: state.balance,
    riskPercent: state.riskPercent,
    stopDistance: state.stopDistance,
    entryPrice: state.entryPrice,
    stopPrice: state.stopPrice,
    pointValue: state.pointValue,
    riskReward: state.riskReward,
    chartPreset: state.chartPreset,
    chart: state.chart
  };
}

function encodeProfileToHash(state) {
  const json = JSON.stringify(extractShareableProfile(state));
  const b64 = toBase64Utf8(json).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `#cfg=${b64}`;
}

function decodeProfileFromHash(hash) {
  try {
    const rawHash = String(hash || '');
    const match = rawHash.match(/cfg=([A-Za-z0-9\-_]+)/);
    if (!match) return null;
    let b64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const parsed = JSON.parse(fromBase64Utf8(b64));
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function normalizeState(rawState) {
  const parsed = rawState && typeof rawState === 'object' ? rawState : {};
  const presetKey = PRESETS[parsed.presetKey] ? parsed.presetKey : DEFAULT_STATE.presetKey;
  return {
    ...DEFAULT_STATE,
    ...parsed,
    interval: INTERVAL_SECONDS[parsed.interval] ? parsed.interval : DEFAULT_STATE.interval,
    secondaryInterval: INTERVAL_SECONDS[parsed.secondaryInterval]
      ? parsed.secondaryInterval
      : DEFAULT_STATE.secondaryInterval,
    layoutMode: parsed.layoutMode === 'split' ? 'split' : 'single',
    soundAlert: Boolean(parsed.soundAlert),
    presetKey,
    calcMode: parsed.calcMode === 'price' ? 'price' : 'distance',
    tradeDirection: parsed.tradeDirection === 'sell' ? 'sell' : 'buy',
    riskReward:
      Number.isFinite(parsed.riskReward) && parsed.riskReward > 0
        ? parsed.riskReward
        : DEFAULT_STATE.riskReward,
    chartPreset:
      parsed.chartPreset === 'custom' || CHART_PRESETS[parsed.chartPreset]
        ? parsed.chartPreset
        : DEFAULT_STATE.chartPreset,
    chart: {
      ...createDefaultChartSettings(),
      ...(parsed.chart || {}),
      studies: Array.isArray(parsed.chart && parsed.chart.studies)
        ? parsed.chart.studies
        : [],
      watchlist: parseWatchlist(parsed.chart && parsed.chart.watchlist)
    }
  };
}

function loadSavedState() {
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      return normalizeState(JSON.parse(rawV2));
    }

    const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const legacy = JSON.parse(rawLegacy);
      return normalizeState({
        ...legacy,
        chart: createDefaultChartSettings()
      });
    }

    return normalizeState({});
  } catch {
    return normalizeState({});
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora falha caso Safari privado bloqueie localStorage
  }
}

function formatUsd(value) {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function formatDistance(value) {
  if (!Number.isFinite(value)) return '0';
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1).replace(/\.0$/, '');
}

function formatRR(value) {
  const num = Number.isFinite(value) && value > 0 ? value : 3;
  return Number.isInteger(num) ? `1:${num}` : `1:${num.toFixed(1).replace(/\.0$/, '')}`;
}

function initApp() {
  let state = loadSavedState();
  let importedFromLink = false;

  if (window.location.hash && window.location.hash.includes('cfg=')) {
    const decoded = decodeProfileFromHash(window.location.hash);
    if (decoded) {
      state = normalizeState({ ...state, ...decoded });
      saveState(state);
      importedFromLink = true;
    }
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      // Ignora erro caso history API não permita
    }
  }

  const appShell = document.getElementById('app-shell');
  const chartStage = document.getElementById('chart-stage');
  const secondaryPane = document.getElementById('secondary-pane');
  const primaryPaneBar = document.getElementById('primary-pane-bar');
  const primaryPaneTf = document.getElementById('primary-pane-tf');
  const tvContainer = document.getElementById('tv_chart_container');
  const tvSecondaryContainer = document.getElementById('tv_chart_secondary');
  const chartFallback = document.getElementById('chart-fallback');
  const retryWidgetBtn = document.getElementById('retry-widget-btn');

  const sessionBadge = document.getElementById('session-badge');
  const sessionLabel = document.getElementById('session-label');
  const calcSessionSubtitle = document.getElementById('calc-session-subtitle');
  const symbolStrip = document.getElementById('symbol-strip');

  const timeframeSelect = document.getElementById('timeframe-select');
  const secondaryTfSelect = document.getElementById('secondary-tf-select');
  const candleTimer = document.getElementById('candle-timer');
  const candleTimerValue = document.getElementById('candle-timer-value');
  const secondaryTimerValue = document.getElementById('secondary-timer-value');
  const restoreTimerValue = document.getElementById('restore-timer-value');
  const soundToggleBtn = document.getElementById('sound-toggle-btn');

  const layoutToggleBtn = document.getElementById('layout-toggle-btn');
  const calcToggleBtn = document.getElementById('calc-toggle-btn');
  const calcBtnRr = document.getElementById('calc-btn-rr');
  const closeCalcBtn = document.getElementById('close-calc-btn');
  const settingsToggleBtn = document.getElementById('settings-toggle-btn');
  const closeSettingsBtn = document.getElementById('close-settings-btn');
  const collapseBarBtn = document.getElementById('collapse-bar-btn');
  const restoreBarBtn = document.getElementById('restore-bar-btn');

  const riskDrawer = document.getElementById('risk-drawer');
  const settingsDrawer = document.getElementById('settings-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const appToast = document.getElementById('app-toast');

  // Calculadora MT5
  const modeTabs = Array.from(document.querySelectorAll('.mode-tab'));
  const priceModeFields = document.getElementById('price-mode-fields');
  const distanceModeField = document.getElementById('distance-mode-field');
  const dirButtons = Array.from(document.querySelectorAll('.dir-btn'));
  const entryInput = document.getElementById('calc-entry');
  const slPriceInput = document.getElementById('calc-sl-price');
  const priceCalcError = document.getElementById('price-calc-error');
  const rrChips = Array.from(document.querySelectorAll('.rr-chip'));
  const rrInput = document.getElementById('calc-rr');

  const presetSelect = document.getElementById('calc-preset');
  const balanceInput = document.getElementById('calc-balance');
  const riskInput = document.getElementById('calc-risk-pct');
  const slInput = document.getElementById('calc-sl');
  const pointValueInput = document.getElementById('calc-point-value');
  const slUnitLabel = document.getElementById('sl-unit-label');

  const outRiskUsd = document.getElementById('out-risk-usd');
  const outLot = document.getElementById('out-lot');
  const outRrLabel = document.getElementById('out-rr-label');
  const outProfitUsd = document.getElementById('out-profit-usd');
  const outTargetDist = document.getElementById('out-target-dist');
  const tpPriceRow = document.getElementById('tp-price-row');
  const outTpPrice = document.getElementById('out-tp-price');
  const copyLotBtn = document.getElementById('copy-lot-btn');
  const copyTpBtn = document.getElementById('copy-tp-btn');

  // Personalização & Sync
  const candlePreview = document.getElementById('candle-preview');
  const previewGrid = document.getElementById('preview-grid');
  const previewScale = document.getElementById('preview-scale');
  const previewCandles = Array.from(document.querySelectorAll('.pv-candle'));
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));
  const presetChips = Array.from(document.querySelectorAll('.preset-chip'));

  const cfgStyle = document.getElementById('cfg-style');
  const cfgUpColor = document.getElementById('cfg-up-color');
  const cfgDownColor = document.getElementById('cfg-down-color');
  const cfgBorderUp = document.getElementById('cfg-border-up');
  const cfgBorderDown = document.getElementById('cfg-border-down');
  const cfgWickUp = document.getElementById('cfg-wick-up');
  const cfgWickDown = document.getElementById('cfg-wick-down');
  const cfgDrawBorder = document.getElementById('cfg-draw-border');
  const cfgDrawWick = document.getElementById('cfg-draw-wick');

  const cfgTheme = document.getElementById('cfg-theme');
  const cfgBgType = document.getElementById('cfg-bg-type');
  const cfgBgColor = document.getElementById('cfg-bg-color');
  const cfgBgEnd = document.getElementById('cfg-bg-end');
  const bgEndField = document.getElementById('bg-end-field');
  const cfgScaleText = document.getElementById('cfg-scale-text');
  const cfgCrosshairColor = document.getElementById('cfg-crosshair-color');
  const cfgShowGrid = document.getElementById('cfg-show-grid');
  const cfgGridColor = document.getElementById('cfg-grid-color');
  const cfgGridOpacity = document.getElementById('cfg-grid-opacity');
  const cfgGridOpacityVal = document.getElementById('cfg-grid-opacity-val');
  const cfgShowCountdown = document.getElementById('cfg-show-countdown');
  const cfgShowPriceline = document.getElementById('cfg-show-priceline');
  const cfgHideVolume = document.getElementById('cfg-hide-volume');
  const cfgDateRanges = document.getElementById('cfg-dateranges');

  const cfgShowWatchlist = document.getElementById('cfg-show-watchlist');
  const cfgDetails = document.getElementById('cfg-details');
  const cfgCalendar = document.getElementById('cfg-calendar');
  const cfgHotlist = document.getElementById('cfg-hotlist');
  const cfgTopToolbar = document.getElementById('cfg-top-toolbar');
  const cfgSideToolbar = document.getElementById('cfg-side-toolbar');
  const cfgShowLegend = document.getElementById('cfg-show-legend');
  const studyCheckboxes = Array.from(document.querySelectorAll('.study-checkbox'));
  const cfgWatchlist = document.getElementById('cfg-watchlist');

  const copySyncLinkBtn = document.getElementById('copy-sync-link-btn');
  const exportJsonBtn = document.getElementById('export-json-btn');
  const importJsonBtn = document.getElementById('import-json-btn');
  const importJsonFile = document.getElementById('import-json-file');

  const resetSettingsBtn = document.getElementById('reset-settings-btn');
  const applySettingsBtn = document.getElementById('apply-settings-btn');

  let widgetRetryTimer = null;
  let toastTimer = null;
  let lastNumericLot = '0.00';
  let lastTpString = '';
  let audioCtx = null;
  let lastAlertKey = '';
  let lastCloseKey = '';

  function showToast(message) {
    window.clearTimeout(toastTimer);
    appToast.textContent = message;
    appToast.hidden = false;
    toastTimer = window.setTimeout(() => {
      appToast.hidden = true;
    }, 2600);
  }

  function playCandleTone(type) {
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(type === 'close' ? 980 : 720, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.17);
      if (navigator.vibrate) navigator.vibrate(70);
    } catch {
      // Ignora bloqueio de áudio
    }
  }

  function renderCharts(attempt = 0) {
    window.clearTimeout(widgetRetryTimer);

    if (!window.TradingView || typeof window.TradingView.widget !== 'function') {
      if (attempt < 25) {
        widgetRetryTimer = window.setTimeout(() => renderCharts(attempt + 1), 200);
      } else {
        chartFallback.hidden = false;
      }
      return;
    }

    chartFallback.hidden = true;
    const isSplit = state.layoutMode === 'split';
    chartStage.classList.toggle('is-split', isSplit);
    secondaryPane.hidden = !isSplit;
    primaryPaneBar.hidden = !isSplit;
    primaryPaneTf.textContent = INTERVAL_LABELS[state.interval] || state.interval;

    tvContainer.innerHTML = '';
    new window.TradingView.widget(
      buildTradingViewConfig(state, {
        containerId: 'tv_chart_container',
        interval: state.interval,
        isSecondary: false
      })
    );

    tvSecondaryContainer.innerHTML = '';
    if (isSplit) {
      new window.TradingView.widget(
        buildTradingViewConfig(state, {
          containerId: 'tv_chart_secondary',
          interval: state.secondaryInterval,
          isSecondary: true
        })
      );
    }
  }

  function syncLayoutButton() {
    const isSplit = state.layoutMode === 'split';
    layoutToggleBtn.setAttribute('aria-pressed', String(isSplit));
    const longLabel = layoutToggleBtn.querySelector('.layout-label-long');
    if (longLabel) {
      longLabel.textContent = isSplit ? '1 Tela' : '2 Telas';
    }
  }

  function syncSoundButton() {
    const active = Boolean(state.soundAlert);
    soundToggleBtn.setAttribute('aria-pressed', String(active));
    soundToggleBtn.textContent = active ? '🔔' : '🔕';
  }

  function updateMarketSession() {
    const s = getMarketSession();
    sessionLabel.textContent = s.label;
    sessionBadge.classList.remove('is-overlap', 'is-active-session', 'is-asia', 'is-quiet');
    if (s.tone === 'overlap') sessionBadge.classList.add('is-overlap');
    else if (s.tone === 'active') sessionBadge.classList.add('is-active-session');
    else if (s.tone === 'asia') sessionBadge.classList.add('is-asia');
    else sessionBadge.classList.add('is-quiet');

    sessionBadge.title = `Sessão: ${s.label} • ${s.brtTime} (Brasília)`;
    calcSessionSubtitle.textContent = `Sessão ${s.label} • ${s.brtTime} BRT`;
  }

  function updateCandleTimer() {
    const primaryCd = getCandleCountdown(state.interval);
    candleTimerValue.textContent = primaryCd.formatted;
    restoreTimerValue.textContent = primaryCd.formatted;
    candleTimer.classList.toggle('is-warning', primaryCd.urgency === 'warning');
    candleTimer.classList.toggle('is-urgent', primaryCd.urgency === 'urgent');

    if (state.layoutMode === 'split') {
      const secCd = getCandleCountdown(state.secondaryInterval);
      secondaryTimerValue.textContent = secCd.formatted;
    }

    if (state.soundAlert) {
      const alertKey = `${state.interval}:${primaryCd.epochIndex}:10`;
      const closeKey = `${state.interval}:${primaryCd.epochIndex}:close`;
      if (primaryCd.remainingSeconds === 10 && lastAlertKey !== alertKey) {
        lastAlertKey = alertKey;
        playCandleTone('warning');
      } else if (primaryCd.remainingSeconds === primaryCd.periodSeconds && lastCloseKey !== closeKey) {
        lastCloseKey = closeKey;
        playCandleTone('close');
      }
    }
  }

  function renderSymbolStrip() {
    const list = parseWatchlist(state.chart.watchlist);
    symbolStrip.innerHTML = '';

    list.forEach((fullSymbol) => {
      const meta = inferSymbolMeta(fullSymbol);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sym-btn';
      btn.dataset.symbol = meta.symbol;
      btn.dataset.preset = meta.presetKey;
      btn.textContent = meta.label;
      btn.classList.toggle('is-active', meta.symbol === state.symbol);
      btn.addEventListener('click', () => {
        state.symbol = meta.symbol;
        if (PRESETS[meta.presetKey]) {
          state.presetKey = meta.presetKey;
          state.pointValue = PRESETS[meta.presetKey].pointValue;
          syncCalculatorInputs();
          updateCalculation();
        }
        saveState(state);
        syncSymbolButtons();
        renderCharts();
      });
      symbolStrip.appendChild(btn);
    });
  }

  function syncSymbolButtons() {
    Array.from(symbolStrip.querySelectorAll('.sym-btn')).forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.symbol === state.symbol);
    });
  }

  function syncCalculatorInputs() {
    const preset = PRESETS[state.presetKey] || PRESETS.xau_pips;
    presetSelect.value = state.presetKey;
    balanceInput.value = String(state.balance);
    riskInput.value = String(state.riskPercent);
    slInput.value = String(state.stopDistance);
    pointValueInput.value = String(state.pointValue);
    entryInput.value = String(state.entryPrice);
    slPriceInput.value = String(state.stopPrice);
    rrInput.value = String(state.riskReward);
    slUnitLabel.textContent = preset.unitLabel;

    const isPrice = state.calcMode === 'price';
    modeTabs.forEach((tab) => {
      const active = tab.dataset.calcMode === state.calcMode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    priceModeFields.hidden = !isPrice;
    distanceModeField.hidden = isPrice;
    tpPriceRow.hidden = !isPrice;

    dirButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.direction === state.tradeDirection);
    });

    rrChips.forEach((chip) => {
      chip.classList.toggle('is-active', Number(chip.dataset.rr) === Number(state.riskReward));
    });
  }

  function updateCalculation() {
    const preset = PRESETS[state.presetKey] || PRESETS.xau_pips;
    const balance = parseFloat(balanceInput.value);
    const riskPercent = parseFloat(riskInput.value);
    const stopDistance = parseFloat(slInput.value);
    const pointValue = parseFloat(pointValueInput.value);
    const entryPrice = parseFloat(entryInput.value);
    const stopPrice = parseFloat(slPriceInput.value);
    const rrVal = parseFloat(rrInput.value);

    state.balance = Number.isFinite(balance) ? balance : 0;
    state.riskPercent = Number.isFinite(riskPercent) ? riskPercent : 0;
    state.stopDistance = Number.isFinite(stopDistance) ? stopDistance : 0;
    state.pointValue = Number.isFinite(pointValue) ? pointValue : 0;
    state.entryPrice = Number.isFinite(entryPrice) ? entryPrice : 0;
    state.stopPrice = Number.isFinite(stopPrice) ? stopPrice : 0;
    state.riskReward = Number.isFinite(rrVal) && rrVal > 0 ? rrVal : 3;
    saveState(state);

    const rrLabelText = formatRR(state.riskReward);
    calcBtnRr.textContent = rrLabelText;
    outRrLabel.textContent = `Alvo Sugerido (${rrLabelText})`;

    if (state.calcMode === 'price') {
      const res = calculatePriceTrade({
        balance: state.balance,
        riskPercent: state.riskPercent,
        entryPrice: state.entryPrice,
        stopPrice: state.stopPrice,
        direction: state.tradeDirection,
        pointValue: state.pointValue,
        pipSize: preset.pipSize,
        riskReward: state.riskReward
      });

      priceCalcError.hidden = res.valid;
      priceCalcError.textContent = res.error;
      lastNumericLot = res.lotSize.toFixed(2);
      outRiskUsd.textContent = formatUsd(res.riskUsd);
      outLot.textContent = `${lastNumericLot} ${preset.lotUnit}`;
      outProfitUsd.textContent = `+${formatUsd(res.profitUsd)}`;
      outTargetDist.textContent = `${formatDistance(res.targetDistance)} ${preset.unitLabel}`;

      if (res.valid && res.takeProfitPrice !== null) {
        lastTpString = res.takeProfitPrice.toFixed(preset.decimals || 2);
        outTpPrice.textContent = lastTpString;
      } else {
        lastTpString = '';
        outTpPrice.textContent = '--';
      }
      return;
    }

    priceCalcError.hidden = true;
    const res = calculateRisk({
      balance: state.balance,
      riskPercent: state.riskPercent,
      stopDistance: state.stopDistance,
      pointValue: state.pointValue,
      riskReward: state.riskReward
    });

    lastNumericLot = res.lotSize.toFixed(2);
    outRiskUsd.textContent = formatUsd(res.riskUsd);
    outLot.textContent = `${lastNumericLot} ${preset.lotUnit}`;
    outProfitUsd.textContent = `+${formatUsd(res.profitUsd)}`;
    outTargetDist.textContent = `${formatDistance(res.targetDistance)} ${preset.unitLabel}`;
  }

  function syncHexTags() {
    document.querySelectorAll('.hex-tag[data-hex-for]').forEach((tag) => {
      const input = document.getElementById(tag.dataset.hexFor);
      if (input) tag.textContent = input.value;
    });
  }

  function syncPresetChips() {
    presetChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.chartPreset === state.chartPreset);
    });
  }

  function syncSettingsInputs() {
    const c = state.chart;
    cfgStyle.value = String(c.style);
    cfgUpColor.value = c.upColor;
    cfgDownColor.value = c.downColor;
    cfgBorderUp.value = c.borderUpColor;
    cfgBorderDown.value = c.borderDownColor;
    cfgWickUp.value = c.wickUpColor;
    cfgWickDown.value = c.wickDownColor;
    cfgDrawBorder.checked = Boolean(c.drawBorder);
    cfgDrawWick.checked = Boolean(c.drawWick);

    cfgTheme.value = c.theme;
    cfgBgType.value = c.bgType;
    cfgBgColor.value = c.bgColor;
    cfgBgEnd.value = c.bgGradientEnd;
    bgEndField.hidden = c.bgType !== 'gradient';
    cfgScaleText.value = c.scaleTextColor;
    cfgCrosshairColor.value = c.crosshairColor;
    cfgShowGrid.checked = Boolean(c.showGrid);
    cfgGridColor.value = c.gridColor;
    cfgGridOpacity.value = String(c.gridOpacity);
    cfgGridOpacityVal.textContent = `${c.gridOpacity}%`;
    cfgShowCountdown.checked = Boolean(c.showCountdown);
    cfgShowPriceline.checked = Boolean(c.showPriceLine);
    cfgHideVolume.checked = Boolean(c.hideVolume);
    cfgDateRanges.checked = Boolean(c.withDateRanges);

    cfgShowWatchlist.checked = Boolean(c.showWatchlist);
    cfgDetails.checked = Boolean(c.showDetails);
    cfgCalendar.checked = Boolean(c.showCalendar);
    cfgHotlist.checked = Boolean(c.showHotlist);
    cfgTopToolbar.checked = Boolean(c.showTopToolbar);
    cfgSideToolbar.checked = Boolean(c.showSideToolbar);
    cfgShowLegend.checked = Boolean(c.showLegend);

    const activeStudies = new Set(Array.isArray(c.studies) ? c.studies : []);
    studyCheckboxes.forEach((cb) => {
      cb.checked = activeStudies.has(cb.value);
    });

    cfgWatchlist.value = parseWatchlist(c.watchlist).join('\n');
    syncHexTags();
    syncPresetChips();
    renderCandlePreview();
  }

  function readSettingsFromInputs() {
    const selectedStudies = studyCheckboxes
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    state.chart = {
      ...state.chart,
      style: cfgStyle.value,
      upColor: cfgUpColor.value,
      downColor: cfgDownColor.value,
      borderUpColor: cfgBorderUp.value,
      borderDownColor: cfgBorderDown.value,
      wickUpColor: cfgWickUp.value,
      wickDownColor: cfgWickDown.value,
      drawBorder: cfgDrawBorder.checked,
      drawWick: cfgDrawWick.checked,

      theme: cfgTheme.value,
      bgType: cfgBgType.value,
      bgColor: cfgBgColor.value,
      bgGradientEnd: cfgBgEnd.value,
      scaleTextColor: cfgScaleText.value,
      crosshairColor: cfgCrosshairColor.value,
      showGrid: cfgShowGrid.checked,
      gridColor: cfgGridColor.value,
      gridOpacity: Number(cfgGridOpacity.value) || 0,
      showCountdown: cfgShowCountdown.checked,
      showPriceLine: cfgShowPriceline.checked,
      hideVolume: cfgHideVolume.checked,
      withDateRanges: cfgDateRanges.checked,

      showWatchlist: cfgShowWatchlist.checked,
      showDetails: cfgDetails.checked,
      showCalendar: cfgCalendar.checked,
      showHotlist: cfgHotlist.checked,
      showTopToolbar: cfgTopToolbar.checked,
      showSideToolbar: cfgSideToolbar.checked,
      showLegend: cfgShowLegend.checked,
      studies: selectedStudies,
      watchlist: parseWatchlist(cfgWatchlist.value)
    };
  }

  function renderCandlePreview() {
    const bgType = cfgBgType.value;
    const bgStart = cfgBgColor.value;
    const bgEnd = cfgBgEnd.value;
    candlePreview.style.background =
      bgType === 'gradient'
        ? `linear-gradient(180deg, ${bgStart} 0%, ${bgEnd} 100%)`
        : bgStart;

    const showGrid = cfgShowGrid.checked;
    const gridOpacity = (Number(cfgGridOpacity.value) || 0) / 100;
    const gridLine = hexToRgba(cfgGridColor.value, gridOpacity);
    previewGrid.style.opacity = showGrid ? '1' : '0';
    previewGrid.style.backgroundImage = `linear-gradient(to right, ${gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${gridLine} 1px, transparent 1px)`;

    previewScale.style.color = cfgScaleText.value;

    const drawBorder = cfgDrawBorder.checked;
    const drawWick = cfgDrawWick.checked;

    previewCandles.forEach((candle) => {
      const isUp = candle.classList.contains('pv-candle--up');
      const body = candle.querySelector('.pv-body');
      const wick = candle.querySelector('.pv-wick');
      const fill = isUp ? cfgUpColor.value : cfgDownColor.value;
      const border = isUp ? cfgBorderUp.value : cfgBorderDown.value;
      const wickColor = isUp ? cfgWickUp.value : cfgWickDown.value;

      body.style.background = fill;
      body.style.borderColor = drawBorder ? border : fill;
      wick.style.background = wickColor;
      wick.style.opacity = drawWick ? '1' : '0';
    });
  }

  function syncBackdrop() {
    const anyOpen = !riskDrawer.hidden || !settingsDrawer.hidden;
    backdrop.hidden = !(anyOpen && window.innerWidth <= 640);
  }

  function setActiveDrawer(target) {
    const openRisk = target === 'risk';
    const openSettings = target === 'settings';

    riskDrawer.hidden = !openRisk;
    riskDrawer.setAttribute('aria-hidden', String(!openRisk));
    calcToggleBtn.setAttribute('aria-expanded', String(openRisk));

    settingsDrawer.hidden = !openSettings;
    settingsDrawer.setAttribute('aria-hidden', String(!openSettings));
    settingsToggleBtn.setAttribute('aria-expanded', String(openSettings));

    syncBackdrop();
  }

  function setBarCollapsed(collapsed) {
    state.barCollapsed = collapsed;
    appShell.classList.toggle('is-bar-collapsed', collapsed);
    restoreBarBtn.hidden = !collapsed;
    saveState(state);
  }

  function setActiveTab(tabName) {
    tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== tabName;
    });
  }

  timeframeSelect.addEventListener('change', () => {
    const nextInterval = timeframeSelect.value;
    if (!INTERVAL_SECONDS[nextInterval]) return;
    state.interval = nextInterval;
    saveState(state);
    updateCandleTimer();
    renderCharts();
  });

  secondaryTfSelect.addEventListener('change', () => {
    const nextInterval = secondaryTfSelect.value;
    if (!INTERVAL_SECONDS[nextInterval]) return;
    state.secondaryInterval = nextInterval;
    saveState(state);
    updateCandleTimer();
    if (state.layoutMode === 'split') {
      renderCharts();
    }
  });

  layoutToggleBtn.addEventListener('click', () => {
    state.layoutMode = state.layoutMode === 'split' ? 'single' : 'split';
    saveState(state);
    syncLayoutButton();
    updateCandleTimer();
    renderCharts();
  });

  soundToggleBtn.addEventListener('click', () => {
    state.soundAlert = !state.soundAlert;
    saveState(state);
    syncSoundButton();
    if (state.soundAlert) {
      playCandleTone('warning');
      showToast('Alerta sonoro ativado (10s antes do fechamento)');
    } else {
      showToast('Alerta sonoro desativado');
    }
  });

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.calcMode = tab.dataset.calcMode === 'price' ? 'price' : 'distance';
      syncCalculatorInputs();
      updateCalculation();
    });
  });

  dirButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tradeDirection = btn.dataset.direction === 'sell' ? 'sell' : 'buy';
      syncCalculatorInputs();
      updateCalculation();
    });
  });

  rrChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const rr = parseFloat(chip.dataset.rr);
      if (!Number.isFinite(rr) || rr <= 0) return;
      state.riskReward = rr;
      rrInput.value = String(rr);
      syncCalculatorInputs();
      updateCalculation();
    });
  });

  rrInput.addEventListener('input', () => {
    const rr = parseFloat(rrInput.value);
    if (Number.isFinite(rr) && rr > 0) {
      state.riskReward = rr;
      rrChips.forEach((chip) => {
        chip.classList.toggle('is-active', Number(chip.dataset.rr) === rr);
      });
    }
    updateCalculation();
  });

  presetSelect.addEventListener('change', () => {
    const selected = PRESETS[presetSelect.value];
    if (!selected) return;
    state.presetKey = presetSelect.value;
    state.pointValue = selected.pointValue;
    pointValueInput.value = String(selected.pointValue);
    slUnitLabel.textContent = selected.unitLabel;
    updateCalculation();
  });

  [balanceInput, riskInput, slInput, pointValueInput, entryInput, slPriceInput].forEach((input) => {
    input.addEventListener('input', updateCalculation);
  });

  calcToggleBtn.addEventListener('click', () => {
    setActiveDrawer(riskDrawer.hidden ? 'risk' : null);
  });

  settingsToggleBtn.addEventListener('click', () => {
    setActiveDrawer(settingsDrawer.hidden ? 'settings' : null);
  });

  closeCalcBtn.addEventListener('click', () => setActiveDrawer(null));
  closeSettingsBtn.addEventListener('click', () => setActiveDrawer(null));
  backdrop.addEventListener('click', () => setActiveDrawer(null));

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tab) setActiveTab(btn.dataset.tab);
    });
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.chartPreset;
      const preset = CHART_PRESETS[key];
      if (!preset) return;
      state.chartPreset = key;
      state.chart = {
        ...state.chart,
        ...preset
      };
      saveState(state);
      syncSettingsInputs();
      renderCharts();
    });
  });

  [
    cfgStyle,
    cfgUpColor,
    cfgDownColor,
    cfgBorderUp,
    cfgBorderDown,
    cfgWickUp,
    cfgWickDown,
    cfgDrawBorder,
    cfgDrawWick,
    cfgTheme,
    cfgBgType,
    cfgBgColor,
    cfgBgEnd,
    cfgScaleText,
    cfgCrosshairColor,
    cfgShowGrid,
    cfgGridColor,
    cfgGridOpacity
  ].forEach((el) => {
    el.addEventListener('input', () => {
      state.chartPreset = 'custom';
      bgEndField.hidden = cfgBgType.value !== 'gradient';
      cfgGridOpacityVal.textContent = `${cfgGridOpacity.value}%`;
      syncHexTags();
      syncPresetChips();
      renderCandlePreview();
    });
  });

  applySettingsBtn.addEventListener('click', () => {
    readSettingsFromInputs();
    saveState(state);
    renderSymbolStrip();
    renderCharts();
    showToast('Configurações aplicadas ao gráfico');
  });

  resetSettingsBtn.addEventListener('click', () => {
    state.chartPreset = 'smc_clean';
    state.chart = createDefaultChartSettings();
    saveState(state);
    syncSettingsInputs();
    renderSymbolStrip();
    renderCharts();
    showToast('Estilo padrão restaurado');
  });

  copySyncLinkBtn.addEventListener('click', async () => {
    readSettingsFromInputs();
    saveState(state);
    const syncUrl = `${window.location.origin}${window.location.pathname}${encodeProfileToHash(state)}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(syncUrl);
        showToast('Link do perfil copiado! Abra no iPhone.');
      } else {
        window.prompt('Copie o link abaixo para sincronizar no iPhone:', syncUrl);
      }
    } catch {
      window.prompt('Copie o link abaixo para sincronizar no iPhone:', syncUrl);
    }
  });

  exportJsonBtn.addEventListener('click', () => {
    readSettingsFromInputs();
    saveState(state);
    const blob = new Blob([JSON.stringify(extractShareableProfile(state), null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'terminal-ao-vivo-perfil.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Perfil JSON exportado');
  });

  importJsonBtn.addEventListener('click', () => {
    importJsonFile.value = '';
    importJsonFile.click();
  });

  importJsonFile.addEventListener('change', async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      state = normalizeState({ ...state, ...parsed });
      saveState(state);
      timeframeSelect.value = state.interval;
      secondaryTfSelect.value = state.secondaryInterval;
      syncLayoutButton();
      syncSoundButton();
      renderSymbolStrip();
      syncCalculatorInputs();
      updateCalculation();
      syncSettingsInputs();
      renderCharts();
      showToast('Perfil importado com sucesso!');
    } catch {
      showToast('Arquivo JSON inválido');
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (!riskDrawer.hidden || !settingsDrawer.hidden)) {
      setActiveDrawer(null);
    }
  });

  window.addEventListener('resize', syncBackdrop);

  collapseBarBtn.addEventListener('click', () => setBarCollapsed(true));
  restoreBarBtn.addEventListener('click', () => setBarCollapsed(false));
  retryWidgetBtn.addEventListener('click', () => renderCharts());

  copyLotBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastNumericLot);
      }
      copyLotBtn.textContent = 'Copiado!';
      window.setTimeout(() => {
        copyLotBtn.textContent = 'Copiar';
      }, 1400);
    } catch {
      copyLotBtn.textContent = lastNumericLot;
      window.setTimeout(() => {
        copyLotBtn.textContent = 'Copiar';
      }, 1600);
    }
  });

  copyTpBtn.addEventListener('click', async () => {
    if (!lastTpString) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastTpString);
      }
      copyTpBtn.textContent = 'Copiado!';
      window.setTimeout(() => {
        copyTpBtn.textContent = 'Copiar TP';
      }, 1400);
    } catch {
      copyTpBtn.textContent = lastTpString;
      window.setTimeout(() => {
        copyTpBtn.textContent = 'Copiar TP';
      }, 1600);
    }
  });

  timeframeSelect.value = state.interval;
  secondaryTfSelect.value = state.secondaryInterval;
  syncLayoutButton();
  syncSoundButton();
  renderSymbolStrip();
  updateMarketSession();
  window.setInterval(updateMarketSession, 30000);
  updateCandleTimer();
  window.setInterval(updateCandleTimer, 250);
  syncCalculatorInputs();
  updateCalculation();
  syncSettingsInputs();
  setBarCollapsed(Boolean(state.barCollapsed));
  setActiveDrawer(null);
  renderCharts();

  if (importedFromLink) {
    showToast('Perfil sincronizado com sucesso!');
  }

  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' || window.location.protocol === 'http:')
  ) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PRESETS,
    INTERVAL_SECONDS,
    CHART_PRESETS,
    DEFAULT_WATCHLIST,
    hexToRgba,
    parseWatchlist,
    inferSymbolMeta,
    getMarketSession,
    buildTradingViewConfig,
    calculateRisk,
    calculatePriceTrade,
    encodeProfileToHash,
    decodeProfileFromHash,
    getCandleCountdown
  };
}
