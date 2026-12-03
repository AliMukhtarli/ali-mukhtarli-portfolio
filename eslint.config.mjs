import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "src/app/components/ui/**",
      "src/app/components/figma/**",
      "figma/**",
      "src/main.tsx",
      "vite.config.ts",
      "vite.figma.config.ts",
    ],
  },
];

export default eslintConfig;
