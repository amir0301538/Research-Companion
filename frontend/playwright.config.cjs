const { defineConfig }=require('@playwright/test');
const process = require('node:process');
module.exports=defineConfig({testDir:'./tests',testMatch:['browser.e2e.cjs','scholar-avatars.e2e.cjs','academic-ui.e2e.cjs'],timeout:30000,workers:1,reporter:'line',use:{baseURL:process.env.RC_BROWSER_BASE_URL || 'http://localhost:5173',headless:true,launchOptions:{executablePath:'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'}}});
