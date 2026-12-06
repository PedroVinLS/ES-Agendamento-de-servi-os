const js = require("@eslint/js");
const globals = require("globals");
const prettier = require("eslint-config-prettier");

module.exports = [
    {
        ignores: ["node_modules/**", "coverage/**", "dist/**", "build/**"],
    },
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
        },
    },
    js.configs.recommended,
    {
        files: [
            "eslint.config.js",
            "src/API/**/*.js",
        ],
        languageOptions: { globals: globals.node },
    },
    {
        files: ["src/frontend/js/**/*.js"],
        languageOptions: {
            sourceType: "script",
            globals: globals.browser,
        },
    },
    prettier,
];
