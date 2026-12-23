export default [
  {
    ignores: ["node_modules/**", "coverage/**", "dist/**"]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { console: "readonly" }
    },
    rules: {
      "no-control-regex": "error",
      "no-undef": "error",
      "no-unreachable": "error",
      "no-unused-vars": "error"
    }
  }
];
