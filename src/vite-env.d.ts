/// <reference types="vite/client" />

// CSS-only font packages (no bundled type declarations) — side-effect imports.
declare module "@fontsource/*";
declare module "@fontsource-variable/*";

interface ImportMetaEnv {
  readonly VITE_API_MODE: "mock" | "live";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
