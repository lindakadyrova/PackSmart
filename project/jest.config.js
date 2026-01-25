export default {
  testEnvironment: "jsdom",

  // Nur Unit Tests
  testMatch: [
    "**/?(*.)+(test).js"
  ],

  // Playwright & e2e ausschließen
  testPathIgnorePatterns: [
    "/node_modules/",
    "/tests/e2e/"
  ]
};
