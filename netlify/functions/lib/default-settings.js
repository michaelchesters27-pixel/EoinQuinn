const DEFAULT_SETTINGS = {
  scannerName: 'EQuinn HSMT Background Scanner',
  pair: 'NQ / ES',
  marketASymbol: 'NQM2026',
  marketBSymbol: 'ESM2026',
  focusMarket: 'NQ',
  confirmMarket: 'ES',
  timezoneBase: 'America/New_York',
  primaryTimeframe: '3min',
  secondaryTimeframe: '5min',
  activeSessions: [
    { start: '03:15', end: '06:00' },
    { start: '09:45', end: '12:30' }
  ],
  activeScanIntervalMin: 1,
  monitorEnabled: true,
  monitorStart: '06:00',
  monitorEnd: '17:00',
  monitorScanIntervalMin: 5,
  weekendScanning: false,
  divergenceLookbackBars: 6,
  orderBlockLookbackBars: 24,
  imbalanceWindowBars: 6,
  requireDualImbalance: true,
  useVwapConfluence: true,
  vwapBandAtrMultiplier: 0.5,
  requireCloseThroughOb: true,
  requireM5Agreement: false,
  tickSize: 0.25,
  entryBufferTicks: 1,
  stopBufferTicks: 2,
  maxChaseTicks: 6,
  minRR: 1.5,
  showCloseState: true,
  closeThresholdPassed: 6,
};

function mergeSettings(stored = {}) {
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    activeSessions: Array.isArray(stored.activeSessions) && stored.activeSessions.length ? stored.activeSessions : DEFAULT_SETTINGS.activeSessions,
  };
}

module.exports = {
  DEFAULT_SETTINGS,
  mergeSettings,
};
