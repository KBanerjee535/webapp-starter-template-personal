"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var cypress_1 = require("cypress");
exports.default = (0, cypress_1.defineConfig)({
    projectId: 'm3otie',
    viewportHeight: 1080,
    viewportWidth: 1920,
    chromeWebSecurity: false,
    e2e: {
        env: {
            "user": {
                "email": process.env.EMAIL,
                "password": process.env.PASSWORD
            },
            "mailHogUrl": process.env.MAILHOGURL,
        },
        setupNodeEvents: function (on, config) {
            // implement node event listeners here
            return config;
        },
        baseUrl: process.env.BASE_URL,
        specPattern: 'cypress/e2e/**/*.{js,jsx,ts,tsx}',
    },
});
