import js from "@eslint/js";
import globals from "globals";
import prettierConfig from "eslint-config-prettier"; // <-- Importieren

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      "no-unused-vars": "warn",
    },
  },
  prettierConfig,
];
