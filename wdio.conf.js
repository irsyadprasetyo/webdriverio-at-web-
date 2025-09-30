import 'dotenv/config';

function getBaseUrl() {
  switch (process.env.ENV) {
    case 'dev':
      return 'https://dev-voila-web.machtwatch.net';
    case 'stg':
      return 'https://stg-voila-web.machtwatch.net';
    case 'prod':
    default:
      return 'https://voila.id';
  }
}

const isMweb = (process.env.TAGS || '').includes('@mobile.web');
const isHeadless = process.env.HEADLESS === 'true';

const mwebArgs = [
  '--disable-gpu',
  `--user-agent=${process.env.MWEB_USER_AGENT}`,
  `--window-size=${process.env.MWEB_WIDTH || 390},${process.env.MWEB_HEIGHT || 985}`,
];

const desktopArgs = [
  '--disable-gpu',
  '--window-size=1920,1080',
];

const baseArgs = isMweb ? mwebArgs : desktopArgs;

// Add headless if requested
if (isHeadless) {
  baseArgs.push('--headless');
}

export const config = {
  runner: 'local',
  specs: ['./test/features/**/*.feature'],
  exclude: [],

  maxInstances: parseInt(process.env.MAX_INSTANCES) || 1,

  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': {
        args: baseArgs,
      },
      'wdio:driverOptions': {
        useBiDi: false,
      },
    },
  ],

  logLevel: 'silent',
  bail: 0,
  baseUrl: getBaseUrl(),
  waitforTimeout: parseInt(process.env.WAIT_TIMEOUT) || 5000,
  connectionRetryTimeout: 60000,
  connectionRetryCount: 3,

  /**
   * ✅ Switch from selenium-standalone → chromedriver service
   */
  services: [],

  framework: 'cucumber',
  reporters: ['spec'],

  cucumberOpts: {
    require: [
      './test/support/hooks.js',
      './test/step-definitions/*.js',
      './test/step-definitions/**/*.js',
    ],
    format: ['pretty'],
    backtrace: false,
    dryRun: false,
    failFast: false,
    snippets: true,
    source: true,
    strict: false,
    failAmbiguousDefinitions: true,
    ignoreUndefinedDefinitions: false,
    tags: process.env.TAGS || '@login',
    timeout: 60000,
  },
};
