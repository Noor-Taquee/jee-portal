import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@components": path.resolve(__dirname, "./src/components"),
      "@layout": path.resolve(__dirname, "./src/layout"),
      "@lib": path.resolve(__dirname, "./src/lib"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@context": path.resolve(__dirname, "./src/context"),
      "@core": path.resolve(__dirname, "./src/core"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@styles": path.resolve(__dirname, "./src/styles"),
      "@icons": path.resolve(__dirname, "./src/lib/icons/index.ts"),
    },
  },
  lint: {
    plugins: ["react", "oxc"],
    categories: {
      correctness: "error",
      suspicious: "warn",
      pedantic: "warn",
    },
    settings: {
      "jsx-runtime": "react",
    },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true,
        },
      ],
      "typescript/no-non-null-assertion": "error",
      "typescript/prefer-readonly-parameter-types": "off",
      "typescript/strict-boolean-expressions": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
      "max-lines-per-function": "off",
    },
    ignorePatterns: ["**/*.test.tsx", "**/*.test.ts"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  fmt: {
    tabWidth: 2,
    useTabs: false,
    printWidth: 80,
    trailingComma: "es5",
    singleQuote: false,
    jsxSingleQuote: false,
    bracketSpacing: true,
    bracketSameLine: false,
    arrowParens: "always",
    singleAttributePerLine: true,
    endOfLine: "lf",
    sortPackageJson: false,
    ignorePatterns: ["node_modules/", "dist/", "build/", ".wrangler/"],
  },
  test: {
    environment: "jsdom",
    include: ["**/*.test.{ts,tsx}"],
  },
  plugins: lazyPlugins(() => [react({ compiler: true })]),
  base: "/",
});
