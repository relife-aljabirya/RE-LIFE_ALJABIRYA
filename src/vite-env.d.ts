/// <reference types="vite/client" />

interface ImportMetaEnv {
  // No custom environment variables required for Leaflet
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
