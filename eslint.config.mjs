import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  ...next,
  ...typescript.map((rule) => ({ ...rule, files: ["**/*.ts", "**/*.tsx"] })),
];
export default config;
