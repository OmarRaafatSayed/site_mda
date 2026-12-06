import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Downloaded WP assets and mirror HTML — not our source code
    "public/**",
    "mirror.mjs",
    "mirror-en.mjs",
    "fix-links.mjs",
    "inspect.js",
  ]),
]);

export default eslintConfig;
