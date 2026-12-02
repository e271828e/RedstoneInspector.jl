// Runs eval.test.ts against a checkout's modules, from its frontend/:
//   FRONTEND=$PWD OUT=<file> npx vitest run --config <this folder>/vitest.config.mjs
export default {
  root: process.env.FRONTEND,
  server: { fs: { strict: false } },
  define: { __INSPECTOR_VERSION__: '"0"', __FORMAT_MAJOR__: "2" },
  test: { include: [new URL("./eval.test.ts", import.meta.url).pathname], environment: "node" },
};
