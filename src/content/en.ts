import type { Content } from './types'
import { GOVLLM_STARS } from '../data/site'

const en: Content = {
  lang: 'en',
  ogLocale: 'en_GB',
  ui: {
    skip: 'Skip to content',
    nav: 'Main',
    newTab: '(opens in a new tab)',
    themeBefore: 'Switch to ',
    themeAfter: ' theme',
    light: 'Light',
    dark: 'Dark',
    switchLang: { label: 'FR', name: 'Version française' },
    problem: 'Problem',
    approach: 'Approach',
    also: 'Also',
    play: 'Play:',
    education: 'Education',
    upcoming: 'Upcoming',
  },
  home: {
    title: 'Jehanne Dussert — Group AI Governance Lead',
    description:
      'Trained in both law and computer science, Group AI Governance Lead at AXA Group Operations. I turn legal rules into code that checks AI systems while they run.',
  },
  person: {
    name: 'Jehanne Dussert',
    intro:
      'Trained in both law and computer science, Group AI Governance Lead at AXA Group Operations. I turn legal rules into code that checks AI systems while they run.',
    links: [
      { label: 'Email', href: 'mailto:research.jehannedussert@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jehanne-dussert' },
      { label: 'GitHub', href: 'https://github.com/JehanneDussert' },
      { label: 'Scholar', href: 'https://scholar.google.com/citations?user=GnSxh78AAAAJ' },
      { label: 'ORCID', href: 'https://orcid.org/0009-0008-3247-2180' },
    ],
  },
  sections: {
    underlaid: {
      label: 'Underlaid',
      short: 'Underlaid',
      title: 'Underlaid — Jehanne Dussert',
      description:
        'In half of Parisian neighbourhoods, reaching an accessible stop takes 17 minutes in a wheelchair, against 3 without constraint.',
    },
    govllm: {
      label: 'GovLLM',
      short: 'GovLLM',
      title: 'GovLLM — Jehanne Dussert',
      description:
        'Legal requirements become rules a machine can check. GovLLM uses AI models as judges to score responses against those rules over time, and measures whether the judges themselves can be trusted.',
    },
    path: {
      label: 'Path',
      short: 'Path',
      title: 'Path — Jehanne Dussert',
      description:
        'Group AI Governance Lead at AXA Group Operations and Expert Evaluator for the European Commission. Previously DGFiP, DINUM, CNFPT and the Council of Europe (CEPEJ). École 42 and University of Strasbourg.',
    },
    talks: {
      label: 'Talks & writing',
      short: 'Talks',
      title: 'Talks & writing — Jehanne Dussert',
      description:
        'Contributions, talks and writing on AI governance: United Nations, European Commission, Council of Europe, Hacktivate AI, Parlez-moi d’IA.',
    },
  },
  underlaid: {
    tag: 'Independent project · 2026',
    title: 'Underlaid',
    figure: { value: 17, unit: 'min', vs: 'vs 3' },
    lede: 'In half of Parisian neighbourhoods, reaching an accessible stop takes 17 minutes in a wheelchair, against 3 without constraint.',
    problem:
      'Data on heat, pollution, housing and access to care in Paris is public but scattered, and nothing says how long everyday places take to reach in a wheelchair.',
    approach:
      'I brought these sources together for the 2,752 neighbourhoods of Paris and its inner suburbs, computed travel times for three ways of getting around, and wrote my hypotheses down before running any calculation.',
    also: [
      { key: '62%', text: 'of highly exposed neighbourhoods in Seine-Saint-Denis are among those with the fewest resources' },
      { key: '1 of 3', text: 'hypotheses held: public services are farther from the neighbourhoods with the most resources' },
      { key: 'data.gouv.fr', text: 'listed as a reuse of French open data, Oct 2026', href: 'https://www.data.gouv.fr/reuses/underlaid-cadre-de-vie-et-acces-aux-lieux-du-quotidien-quartier-par-quartier' },
    ],
    buttons: [
      { label: 'Open the map', href: 'https://underlaid.fr', primary: true },
      { label: 'Code', href: 'https://github.com/JehanneDussert/underlaid' },
      { label: 'Cite', href: 'https://doi.org/10.5281/zenodo.23083312' },
    ],
    mapAlt:
      'Map of the 2,752 neighbourhoods of Paris and its inner suburbs, shaded by how many exposures each one cumulates',
  },
  govllm: {
    tag: 'Open-source research · 2026',
    title: 'GovLLM',
    headline: 'Policy-as-code',
    lede: 'Legal requirements become rules a machine can check. GovLLM uses AI models as judges to score responses against those rules over time, and measures whether the judges themselves can be trusted.',
    problem:
      'How do you justify a model choice six months after go-live? One-off benchmarks cannot answer, and the AI models used as judges have biases of their own.',
    approach:
      'Each use case gets a profile written as code, with indicators aligned with the AI Act, GDPR and ANSSI. Small local models score the responses. A Python library compares these judges with human annotations and abstains when a judge is not reliable enough. The scores are indicators, not proof of compliance.',
    also: [
      { key: 'PyPI', text: 'Python library, version 0.1.0, December 2026', href: 'https://pypi.org/project/govllm/' },
      { key: 'OECD.AI', text: 'listed in the Catalogue of Tools and Metrics, June 2026', href: 'https://oecd.ai/en/catalogue/tools/govllm' },
      { key: 'Interoperable Europe', text: 'featured in the European Commission’s EUPL collection, June 2026', href: 'https://interoperable-europe.ec.europa.eu/node/734444' },
      { key: 'arXiv', text: 'preprint “Who judges the judges?”, May 2026', href: 'https://arxiv.org/abs/2605.24737' },
      ...(GOVLLM_STARS
        ? [{ key: `${GOVLLM_STARS} ★`, text: 'stars on GitHub', href: 'https://github.com/JehanneDussert/govllm' }]
        : []),
      {
        key: 'Hacktivate AI',
        text: 'policy-as-code guidance and a European Agent Passport, proposed by the track I captained, Dec 2026',
        href: '/talks',
      },
    ],
    buttons: [
      { label: 'Code', href: 'https://github.com/JehanneDussert/govllm', primary: true },
      { label: 'Library', href: 'https://pypi.org/project/govllm/' },
      { label: 'Preprint', href: 'https://arxiv.org/abs/2605.24737' },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/JehanneDussert/govllm-compliance-corpus' },
      { label: 'Cite', href: 'https://doi.org/10.5281/zenodo.24903179' },
    ],
    videoLabel: "Excerpt from Parlez-moi d'IA n°106, in French, subtitled",
  },
  path: [
    {
      title: 'Group AI Governance Lead',
      subtitle: 'AXA Group Operations',
      year: '2026–',
      description:
        'Leads AI governance for the Group across 17 countries, with a focus on agentic AI: a risk-based approach with Risk and Compliance, a federated model with the entities, and rules turned into enforceable controls (policy-as-code). Product Owner of the Group AI governance tool.',
    },
    {
      title: 'Tech Lead GenAI & AI Governance Coordinator',
      subtitle: 'DGFiP, France’s public finance and tax administration',
      year: '2024–26',
      description:
        'Tech lead for generative AI: built and deployed LLMs on in-house sovereign infrastructure, piloted with 3,000 users. Also led the national AI usage doctrine, covering 93,000 staff, with security, legal and business teams; represented France in the EU Fiscalis working group on generative AI.',
    },
    {
      title: 'Expert Evaluator',
      subtitle: 'European Commission',
      year: '2025–',
      description: 'Evaluates AI research proposals for Horizon Europe: risk, feasibility, impact.',
    },
    {
      title: 'Generative AI trainer',
      subtitle: 'CNFPT (French national centre for local civil service)',
      year: '2024–26',
      description: 'Trained local government staff on the uses and limits of generative AI.',
    },
    {
      title: 'AI Advisory Board member',
      subtitle: 'Council of Europe (CEPEJ)',
      year: '2024–25',
      description: 'Appointed member; co-author of the board’s first report on AI in judicial systems.',
      href: 'https://www.coe.int/fr/web/cepej/-/cepej-appoints-members-for-its-artificial-intelligence-advisory-board-for-the-period-2024-2025',
    },
    {
      title: 'Generative AI Engineer',
      subtitle: 'DINUM, the French government’s digital agency',
      year: '2023–24',
      description:
        'Developer on Albert, the French government’s generative AI, through to its pilot with 3,000 users.',
    },
    {
      title: 'Lead 3D Developer',
      subtitle: 'French Ministry of the Interior · Government Innovation Fellow, EIG (the French government’s tech fellowship)',
      year: '2022–23',
      description:
        'Designed TwinCity, a synthetic Paris for testing bias in computer vision; led a team of three and wrote the project’s governance protocol.',
    },
  ],
  education: [
    { title: 'Digital Technology Architect', subtitle: 'École 42, Paris', year: '2019–22' },
    { title: 'Master’s degree in Cyberjustice', subtitle: 'Faculty of Law, University of Strasbourg', year: '2018–19' },
  ],
  // Newest first. Items with a `date` on or after the day of the build are listed under “Upcoming”.
  talks: [
    {
      title: 'Hacktivate AI 2.0',
      subtitle: 'Track captain, “Agentic AI Governance” · CEPS, ECIPE and OpenAI · Brussels',
      year: '1 Dec 2026',
      date: '2026-12-01',
      href: 'https://events.openai.com/hacktivateai/',
      points: [
        'Clear roles across model provider, agent provider, user and counterparty',
        'Policy-as-code guidance, so compliance runs at the speed of the agent',
        'A European Agent Passport, to trace every agent action back to who is accountable',
      ],
      image: {
        src: '/media/hacktivate-2026.webp',
        alt: 'Jehanne Dussert during the Agentic AI Governance track session at Hacktivate AI 2.0',
        credit: 'Photo: Hacktivate AI',
      },
      related: { label: 'Related project: GovLLM', href: '/govllm' },
    },
    {
      title: 'Governing agentic AI at scale',
      subtitle: 'Talk · Chief Data & AI Officers meeting hosted by Umake',
      year: '26 Nov 2026',
      date: '2026-11-26',
    },
    {
      title: 'Parlez-moi d’IA n°106',
      subtitle: 'Radio · Cause Commune',
      year: 'Sep 2026',
      href: 'https://www.youtube.com/watch?v=VBzLZySLnWU&t=482s',
    },
    { title: 'AI Act, Article 50', subtitle: 'European Commission · contribution', year: 'Jun 2026' },
    {
      title: 'Global Dialogue on AI Governance',
      subtitle: 'United Nations · contribution',
      year: 'Apr 2026',
      href: 'https://www.un.org/global-dialogue-ai-governance/en/inputs',
    },
    {
      title: 'Tech & Finance: innovation at the heart of everyday life',
      subtitle: 'Round table · La Tech pour Toutes, École 42 Paris',
      year: 'Nov 2025',
      href: 'https://www.lemondeinformatique.fr/applications-developpement/2025-11-17-avec-la-tech-pour-toutes-l-ecole-42-renouvelle-son-soutien-a-la-mixite-it',
    },
    {
      title: 'Hacktivate AI',
      subtitle: 'Allied for Startups and OpenAI · participant, pitched my team’s proposals · Brussels',
      year: '23 Sep 2025',
      href: 'https://events.openai.com/hacktivateai/',
    },
    {
      title: 'AI Week: legal AI for legal professionals and students',
      subtitle: 'Talk · Grenoble Faculty of Law, Université Grenoble Alpes',
      year: 'Sep 2025',
      href: 'https://droit.univ-grenoble-alpes.fr/en/faculty/news/in-the-spotlight/retour-sur-l-ia-week-1642965.kjsp',
    },
    {
      title: 'First report on AI in the judiciary',
      subtitle: 'Council of Europe · AI Advisory Board (CEPEJ)',
      year: '2025',
      href: 'https://rm.coe.int/cepej-aiab-2024-4rev5-en-first-aiab-report-2788-0938-9324-v-1/1680b49def',
    },
    {
      title: 'The diary of Mia, 2042–2048',
      subtitle: 'Fiction · Flaash n°4, AI issue',
      year: 'Autumn 2024',
      href: 'https://www.flaash.fr/numeros/004-ia',
    },
    {
      title: 'What if women were the future of tech?',
      subtitle: 'Radio · Les Temps électriques, Amicus Radio',
      year: 'Mar 2023',
      href: 'https://radio.amicus-curiae.net/podcast/et-si-les-femmes-etaient-lavenir-de-la-tech/',
    },
    {
      title: 'Portrait of an augmented jurist: law, code and criminology',
      subtitle: 'Podcast · Outside The Lex',
      year: 'Feb 2021',
      href: 'https://www.deezer.com/episode/277764362',
    },
    {
      title: 'Inventory of best practices for algorithmic systems in public services',
      subtitle: 'Report · Cyberjustice Laboratory, Université de Montréal',
      year: 'Jul 2019',
      href: 'https://www.cyberjustice.ca/2019/07/24/mise-en-place-de-systemes-algorithmiques-en-vue-dameliorer-la-fourniture-de-services-aux-citoyens-le-laboratoire-devoile-son-inventaire-des-bonnes-pratiques-les-plus-repandues/',
    },
  ],
  organisers: {
    title: 'For event organisers',
    bio: {
      label: 'Short bio',
      text: 'Jehanne Dussert is trained in both law and computer science and is Group AI Governance Lead at AXA. She leads AI governance for the Group across 17 countries, with a focus on agentic AI and policy-as-code. She previously led the national AI usage doctrine at the French tax administration. She has contributed to work by the United Nations, the European Commission and the Council of Europe, and her open-source framework GovLLM is listed in the OECD.AI Catalogue.',
    },
    copy: 'Copy',
    copied: 'Copied',
    facts: [
      {
        label: 'Topics',
        text: 'Agentic AI governance · Continuously verified compliance (policy-as-code) · Generative AI in the public sector',
      },
      { label: 'Formats & languages', text: 'Keynote, panel, workshop · French, English' },
    ],
    contact: { label: 'Contact', email: 'research.jehannedussert@gmail.com' },
    // HD photos, e.g. { label: 'Portrait, 3000 × 2000 px', href: '/media/jehanne-dussert-portrait.jpg' }
    photos: { label: 'Photos', items: [] },
  },
}

export default en
