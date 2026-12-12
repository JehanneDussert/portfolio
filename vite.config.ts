import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { copyFileSync, writeFileSync } from 'node:fs'
import { legacyRedirects } from './src/data/redirects'
import { DEFAULT_LANG, LANGS, SITE_URL, pathFor, sections, type SectionKey } from './src/data/site'
import en from './src/content/en'
import type { ListItem, ProjectSheet } from './src/content/types'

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

// dist/sitemap.xml, written after the prerender: every page in every language, dated the day of the build.
function writeSitemap() {
  const keys: (SectionKey | null)[] = [null, ...sections.map((s) => s.key)]
  const loc = (path: string) => SITE_URL + (path === '/' ? '/' : path)
  const urls = keys.flatMap((key) => {
    const alternates = [
      ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${loc(pathFor(l, key))}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(pathFor(DEFAULT_LANG, key))}"/>`,
    ].join('\n')
    return LANGS.map(
      (l) => `  <url>\n    <loc>${loc(pathFor(l, key))}</loc>\n    <lastmod>${buildDate}</lastmod>\n${alternates}\n  </url>`,
    )
  })
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
  writeFileSync('dist/sitemap.xml', xml)
}

// dist/llms.txt (https://llmstxt.org): the whole site as plain Markdown, for AI assistants and crawlers
// that read one file rather than following links. Built from the English content, so it never drifts.
function writeLlmsTxt() {
  const abs = (href: string) => (href.startsWith('/') ? SITE_URL + href : href)
  const link = (label: string, href?: string) => (href ? `[${label}](${abs(href)})` : label)
  const row = (i: ListItem) =>
    `- **${link(i.title, i.href)}**, ${i.subtitle} (${i.year})` +
    (i.description ? `: ${i.description}` : '') +
    (i.points?.length ? '\n' + i.points.map((p) => `  - ${p}`).join('\n') : '')
  const sheet = (key: 'govllm' | 'underlaid', p: ProjectSheet) =>
    [
      `### ${link(p.title, pathFor('en', key))}`,
      `${p.tag}. ${p.lede}`,
      `- Problem: ${p.problem}`,
      `- Approach: ${p.approach}`,
      ...p.also.map((a) => `- ${link(a.key, a.href)}: ${a.text}`),
      `- Links: ${p.buttons.map((b) => link(b.label, b.href)).join(' · ')}`,
    ].join('\n')
  const today = (i: ListItem) => !i.date || i.date < buildDate
  const txt = `# ${en.person.name}

> ${en.person.intro}

${en.organisers.bio.text}

Profiles: ${en.person.links.map((l) => link(l.label, l.href)).join(' · ')}

French version of the site: ${SITE_URL}/fr

## Projects

${sheet('govllm', en.govllm)}

${sheet('underlaid', en.underlaid)}

## Path

${en.path.map(row).join('\n')}

### Education

${en.education.map(row).join('\n')}

## Talks & writing

${en.talks.filter(today).map(row).join('\n')}

## For event organisers

${en.organisers.facts.map((f) => `- ${f.label}: ${f.text}`).join('\n')}
- Contact: ${en.organisers.contact.email}

## Pages

${[null, ...sections.map((s) => s.key)].map((k) => `- ${SITE_URL}${k ? pathFor('en', k) : '/'}`).join('\n')}
`
  writeFileSync('dist/llms.txt', txt)
}

export default defineConfig({
  define: { __BUILD_DATE__: JSON.stringify(buildDate), __GOVLLM_STARS__: JSON.stringify(stars) },
  // @ts-ignore — vite-ssg options
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    // /govllm → dist/govllm/index.html, served as-is by Vercel
    dirStyle: 'nested',
    // Static routes only (vite-ssg's default), minus the old URLs: they are 301s in vercel.json.
    includedRoutes: (paths: string[]) => paths.filter((p) => !/[:*]/.test(p) && !redirected.has(p)),
    onFinished: () => {
      writeSitemap()
      writeLlmsTxt()
      // Unknown URLs get a real 404 (Vercel serves dist/404.html with that status) instead of the
      // home page with a 200, which Google reported as duplicate pages. The router then shows home.
      copyFileSync('dist/index.html', 'dist/404.html')
    },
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
