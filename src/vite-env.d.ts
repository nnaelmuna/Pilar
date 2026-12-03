/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_ENV?: "development" | "staging" | "production";
  readonly VITE_ENABLE_3D_STATS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
