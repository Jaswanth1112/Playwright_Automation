// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  timeout : 30000 ,
  expect :{
    timeout : 5000 ,
  } ,
  reporter : 'html',

  use: {

    browserName : 'chromium' ,
    headless : false,
    screenshot :'on',
    video : 'retain-on-failure',
    trace : 'retain-on-failure'//off/on

  },

});
module.exports = config

