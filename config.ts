/** Central configuration for TCMS. Paste the deployed Apps Script Web App URL here. */
export const APP_CONFIG = {
  appName: 'Technical Complaint Management System',
  appShortName: 'TCMS',
  apiBaseUrl: 'https://script.google.com/macros/s/AKfycbxRsUd3DaVvumGYnKxwLnf2bcj9WKcXB6-93tfrkHbAj2AwqGaOqtLMh7szEsDiUQk1/exec',
  requestTimeoutMs: 20000,
};

export const isApiConfigured = () =>
  APP_CONFIG.apiBaseUrl.startsWith('https://script.google.com/macros/s/') &&
  APP_CONFIG.apiBaseUrl.endsWith('/exec');
