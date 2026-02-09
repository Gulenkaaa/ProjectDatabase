// env.d.ts
/// <reference types="vite/client" />
/// <reference types="unplugin-vue-router/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_SOME_KEY: string
  // more variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
