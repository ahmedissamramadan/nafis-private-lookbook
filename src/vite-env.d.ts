/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONCIERGE_NUMBER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
