/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ODIN_BASE_URL: string;
  readonly VITE_API_URL: string;
  readonly VITE_ODIN_SALT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}