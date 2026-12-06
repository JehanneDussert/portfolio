/// <reference types="vite/client" />

/** Day of the build, YYYY-MM-DD (vite.config.ts) */
declare const __BUILD_DATE__: string

/** GovLLM's GitHub stars at build time, or null if GitHub could not be reached (vite.config.ts) */
declare const __GOVLLM_STARS__: number | null
