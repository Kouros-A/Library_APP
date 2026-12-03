/* eslint-disable quotes */
/* eslint-disable indent */
module.exports = {
  env: {
    es2021: true,
    node: true,
  },
  extends: ["eslint:recommended"],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: "module",
  },
  rules: {
    indent: ["error", "tab"],
    quotes: ["error", "single"],
    semi: ["error", "always"],
    "comma-dangle": ["warn", "always-multiline"],
  },
};
