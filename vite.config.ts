import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { legacyRedirects } from './src/data/redirects'

// Day of the build, shared by the prerender and the client bundle so both list the same upcoming talks.
const buildDate = new Date().toISOString().slice(0, 10)
const redirected = new Set(legacyRedirects.map((r) => r.from))

// GovLLM's GitHub stars, read once per build. GOVLLM_STARS overrides it; if GitHub can't be reached,
// the value is null and the row is left out rather than showing a stale number.
async function govllmStars(): Promise<number | null> {
  if (process.env.GOVLLM_STARS) return Number(process.env.GOVLLM_STARS)
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' }
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    const res = await fetch('https://api.github.com/repos/JehanneDussert/govllm', {
      headers,
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return null
    const n = (await res.json()).stargazers_count
    return typeof n === 'number' ? n : null
  } catch {
    return null
  }
}
const stars = await govllmStars()

export default defineConfig({
  define: { __BUILD_DATE__: JSON.stringify(buildDate), __GOVLLM_STARS__: JSON.stringify(stars) },
  // @ts-ignore — vite-ssg options
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    // /govllm → dist/govllm/index.html, served as-is by Vercel before the SPA rewrite
    dirStyle: 'nested',
    // Static routes only (vite-ssg's default), minus the old URLs: they are 301s in vercel.json.
    includedRoutes: (paths: string[]) => paths.filter((p) => !/[:*]/.test(p) && !redirected.has(p)),
  },
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
})
