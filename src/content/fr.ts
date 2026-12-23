import type { Content } from './types'
import { GOVLLM_STARS } from '@/data/site'

// French typography: a no-break space ( ) before : ; ? % and inside « ».

const fr: Content = {
  lang: 'fr',
  ogLocale: 'fr_FR',
  ui: {
    skip: 'Aller au contenu',
    nav: 'Principal',
    newTab: '(s’ouvre dans un nouvel onglet)',
    themeBefore: 'Passer au thème ',
    themeAfter: '',
    light: 'Clair',
    dark: 'Sombre',
    switchLang: { label: 'EN', name: 'English version' },
    problem: 'Problème',
    approach: 'Méthode',
    also: 'Aussi',
    play: 'Lire :',
    education: 'Formation',
    upcoming: 'À venir',
  },
  home: {
    title: 'Jehanne Dussert — Group AI Governance Lead',
    description:
      'Ingénieure et juriste, Group AI Governance Lead chez AXA Group Operations. Je traduis le droit en code, pour que la conformité des systèmes d’IA se vérifie en continu.',
  },
  person: {
    name: 'Jehanne Dussert',
    intro:
      'Ingénieure et juriste, Group AI Governance Lead chez AXA Group Operations. Je traduis le droit en code, pour que la conformité des systèmes d’IA se vérifie en continu.',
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
        'Dans la moitié des quartiers parisiens, rejoindre un arrêt accessible prend 17 minutes en fauteuil roulant, contre 3 sans contrainte.',
    },
    govllm: {
      label: 'GovLLM',
      short: 'GovLLM',
      title: 'GovLLM — Jehanne Dussert',
      description:
        'Les exigences juridiques deviennent des règles qu’une machine peut vérifier. GovLLM utilise des modèles d’IA comme juges pour évaluer les réponses au regard de ces règles, dans la durée, et mesure si ces juges sont eux-mêmes fiables.',
    },
    path: {
      label: 'Parcours',
      short: 'Parcours',
      title: 'Parcours — Jehanne Dussert',
      description:
        'Group AI Governance Lead chez AXA Group Operations et experte évaluatrice pour la Commission européenne. Auparavant DGFiP, DINUM, CNFPT et Conseil de l’Europe (CEPEJ). École 42 et Université de Strasbourg.',
    },
    talks: {
      label: 'Interventions & écrits',
      short: 'Interventions',
      title: 'Interventions & écrits — Jehanne Dussert',
      description:
        'Contributions, interventions et écrits sur la gouvernance de l’IA : Nations unies, Commission européenne, Conseil de l’Europe, Hacktivate AI, Parlez-moi d’IA.',
    },
  },
  underlaid: {
    tag: 'Projet indépendant · 2026',
    title: 'Underlaid',
    figure: { value: 17, unit: 'min', vs: 'contre 3' },
    lede: 'Dans la moitié des quartiers parisiens, rejoindre un arrêt accessible prend 17 minutes en fauteuil roulant, contre 3 sans contrainte.',
    problem:
      'Les données sur la chaleur, la pollution, le logement et l’accès aux soins à Paris sont publiques mais éparpillées, et rien ne dit combien de temps il faut pour rejoindre les lieux du quotidien en fauteuil roulant.',
    approach:
      'J’ai rassemblé ces sources pour les 2 752 quartiers de Paris et de la petite couronne, calculé les temps de trajet pour trois façons de se déplacer, et écrit mes hypothèses avant de lancer le moindre calcul.',
    also: [
      { key: '62 %', text: 'des quartiers très exposés de Seine-Saint-Denis comptent parmi ceux qui ont le moins de ressources' },
      { key: '1 sur 3', text: 'hypothèse vérifiée : les services publics sont plus loin des quartiers qui ont le plus de ressources' },
      { key: 'data.gouv.fr', text: 'référencé comme réutilisation des données publiques, oct. 2026', href: 'https://www.data.gouv.fr/reuses/underlaid-cadre-de-vie-et-acces-aux-lieux-du-quotidien-quartier-par-quartier' },
    ],
    buttons: [
      { label: 'Voir la carte', href: 'https://underlaid.fr', primary: true },
      { label: 'Code', href: 'https://github.com/JehanneDussert/underlaid' },
      { label: 'Citer', href: 'https://doi.org/10.5281/zenodo.23083312' },
    ],
    mapAlt:
      'Carte des 2 752 quartiers de Paris et de la petite couronne, colorés selon le nombre d’expositions cumulées',
  },
  govllm: {
    tag: 'Recherche open source · 2026',
    title: 'GovLLM',
    headline: 'Policy-as-code',
    lede: 'Les exigences juridiques deviennent des règles qu’une machine peut vérifier. GovLLM utilise des modèles d’IA comme juges pour évaluer les réponses au regard de ces règles, dans la durée, et mesure si ces juges sont eux-mêmes fiables.',
    problem:
      'Comment justifier le choix d’un modèle six mois après sa mise en production ? Un test ponctuel ne suffit pas, et les modèles d’IA utilisés comme juges ont leurs propres biais.',
    approach:
      'Chaque cas d’usage reçoit un profil écrit en code, avec des indicateurs alignés sur l’AI Act, le RGPD et l’ANSSI. De petits modèles locaux évaluent les réponses. Une bibliothèque Python compare ces juges à des annotations humaines et s’abstient quand un juge n’est pas assez fiable. Les scores sont des indicateurs, pas une preuve de conformité.',
    also: [
      { key: 'PyPI', text: 'bibliothèque Python, version 0.1.0, décembre 2026', href: 'https://pypi.org/project/govllm/' },
      { key: 'OECD.AI', text: 'référencé dans le catalogue d’outils et de métriques de l’OCDE, juin 2026', href: 'https://oecd.ai/en/catalogue/tools/govllm' },
      { key: 'Interoperable Europe', text: 'mis en avant dans la collection EUPL de la Commission européenne, juin 2026', href: 'https://interoperable-europe.ec.europa.eu/node/734444' },
      { key: 'arXiv', text: 'prépublication « Who judges the judges? », mai 2026', href: 'https://arxiv.org/abs/2605.24737' },
      ...(GOVLLM_STARS
        ? [{ key: `${GOVLLM_STARS} ★`, text: 'étoiles sur GitHub', href: 'https://github.com/JehanneDussert/govllm' }]
        : []),
      {
        key: 'Hacktivate AI',
        text: 'guides de policy-as-code et passeport européen des agents, proposés par la track que j’ai animée, déc. 2026',
        href: '/fr/interventions',
      },
    ],
    buttons: [
      { label: 'Code', href: 'https://github.com/JehanneDussert/govllm', primary: true },
      { label: 'Bibliothèque', href: 'https://pypi.org/project/govllm/' },
      { label: 'Prépublication', href: 'https://arxiv.org/abs/2605.24737' },
      { label: 'Jeu de données', href: 'https://huggingface.co/datasets/JehanneDussert/govllm-compliance-corpus' },
      { label: 'Citer', href: 'https://doi.org/10.5281/zenodo.24903179' },
    ],
    videoLabel: 'Extrait de Parlez-moi d’IA n°106, sous-titré',
  },
  path: [
    {
      title: 'Group AI Governance Lead',
      subtitle: 'AXA Group Operations',
      year: '2026–',
      description:
        'Pilote la gouvernance de l’IA du Groupe dans 17 pays, avec une priorité sur l’IA agentique : approche par les risques avec Risk et Compliance, modèle fédéré avec les entités, règles traduites en contrôles exécutables (policy-as-code). Product Owner de l’outil de gouvernance IA du Groupe.',
    },
    {
      title: 'Tech Lead GenAI & coordinatrice de la gouvernance de l’IA',
      subtitle: 'DGFiP (Direction générale des Finances publiques)',
      year: '2024–26',
      description:
        'Tech lead IA générative : développement et déploiement de LLM sur une infrastructure souveraine interne, pilotés auprès de 3 000 utilisateurs. A aussi piloté la doctrine nationale d’usage de l’IA, qui couvre 93 000 agents, avec les métiers, la sécurité et le juridique ; représentante de la France au groupe de travail EU Fiscalis sur l’IA générative.',
    },
    {
      title: 'Experte évaluatrice',
      subtitle: 'Commission européenne',
      year: '2025–',
      description: 'Évalue des projets de recherche en IA pour Horizon Europe : risques, faisabilité, impact.',
    },
    {
      title: 'Formatrice IA générative',
      subtitle: 'CNFPT (Centre national de la fonction publique territoriale)',
      year: '2024–26',
      description: 'A formé les agents des collectivités territoriales aux usages et aux limites de l’IA générative.',
    },
    {
      title: 'Membre de l’AI Advisory Board',
      subtitle: 'Conseil de l’Europe (CEPEJ)',
      year: '2024–25',
      description: 'Membre nommée ; co-autrice du premier rapport du board sur l’IA dans les systèmes judiciaires.',
      href: 'https://www.coe.int/fr/web/cepej/-/cepej-appoints-members-for-its-artificial-intelligence-advisory-board-for-the-period-2024-2025',
    },
    {
      title: 'Ingénieure IA générative',
      subtitle: 'DINUM (Direction interministérielle du numérique)',
      year: '2023–24',
      description:
        'Développeuse sur Albert, l’IA générative de l’État, jusqu’à son pilote auprès de 3 000 utilisateurs.',
    },
    {
      title: 'Lead développeuse 3D',
      subtitle: 'Ministère de l’Intérieur · Entrepreneuse d’intérêt général (programme EIG)',
      year: '2022–23',
      description:
        'A conçu TwinCity, un Paris synthétique pour tester les biais de la vision par ordinateur ; a dirigé une équipe de 3 et rédigé le protocole de gouvernance du projet.',
    },
  ],
  education: [
    { title: 'Architecte en technologie numérique', subtitle: 'École 42, Paris', year: '2019–22' },
    { title: 'Master 2 Cyberjustice', subtitle: 'Faculté de droit, Université de Strasbourg', year: '2018–19' },
  ],
  // Newest first. Items with a `date` on or after the day of the build are listed under « À venir ».
  talks: [
    {
      title: 'Hacktivate AI 2.0',
      subtitle: 'Track captain « Agentic AI Governance » · CEPS, ECIPE et OpenAI · Bruxelles',
      year: '1er déc. 2026',
      date: '2026-12-01',
      href: 'https://events.openai.com/hacktivateai/',
      points: [
        'Des rôles clairs entre fournisseur du modèle, fournisseur de l’agent, utilisateur et contrepartie',
        'Des guides de policy-as-code, pour une conformité à la vitesse de l’agent',
        'Un passeport européen des agents, pour remonter de chaque action à son responsable',
      ],
      image: {
        src: '/media/hacktivate-2026.webp',
        alt: 'Jehanne Dussert pendant la session de la track Agentic AI Governance à Hacktivate AI 2.0',
        credit: 'Photo : Hacktivate AI',
      },
      related: { label: 'Projet lié : GovLLM', href: '/fr/govllm' },
    },
    {
      title: 'Gouverner l’IA agentique à l’échelle',
      subtitle: 'Intervention · rencontre de Chief Data & AI Officers organisée par Umake',
      year: '26 nov. 2026',
      date: '2026-11-26',
    },
    {
      title: 'Parlez-moi d’IA n°106',
      subtitle: 'Radio · Cause Commune',
      year: 'sept. 2026',
      href: 'https://www.youtube.com/watch?v=VBzLZySLnWU&t=482s',
    },
    { title: 'AI Act, article 50', subtitle: 'Commission européenne · contribution', year: 'juin 2026' },
    {
      title: 'Dialogue mondial sur la gouvernance de l’IA',
      subtitle: 'Nations unies · contribution',
      year: 'avr. 2026',
      href: 'https://www.un.org/global-dialogue-ai-governance/en/inputs',
    },
    {
      title: 'Tech & Finance : l’innovation au cœur du quotidien',
      subtitle: 'Table ronde · La Tech pour Toutes, École 42 Paris',
      year: 'nov. 2025',
      href: 'https://www.lemondeinformatique.fr/applications-developpement/2025-11-17-avec-la-tech-pour-toutes-l-ecole-42-renouvelle-son-soutien-a-la-mixite-it',
    },
    {
      title: 'Hacktivate AI',
      subtitle: 'Allied for Startups et OpenAI · participante, a pitché les propositions de son équipe · Bruxelles',
      year: '23 sept. 2025',
      href: 'https://events.openai.com/hacktivateai/',
    },
    {
      title: 'IA Week : l’IA juridique au service des professionnels du droit et des étudiants',
      subtitle: 'Intervention · Faculté de droit de Grenoble, Université Grenoble Alpes',
      year: 'sept. 2025',
      href: 'https://crj.univ-grenoble-alpes.fr/sites/default/files/Mediatheque/Programme-IA-WEEK-version15juillet2025.pdf',
    },
    {
      title: 'Premier rapport sur l’IA dans la justice',
      subtitle: 'Conseil de l’Europe · AI Advisory Board (CEPEJ)',
      year: '2025',
      href: 'https://rm.coe.int/cepej-aiab-2024-4rev5-fr-premier-rapport-de-l-aiab-2763-5985-0252-v-1/1680b49df0',
    },
    {
      title: 'Le journal de Mia, 2042–2048',
      subtitle: 'Fiction · Flaash n°4, numéro IA',
      year: 'automne 2024',
      href: 'https://www.flaash.fr/numeros/004-ia',
    },
    {
      title: 'Et si les femmes étaient l’avenir de la tech ?',
      subtitle: 'Radio · Les Temps électriques, Amicus Radio',
      year: 'mars 2023',
      href: 'https://radio.amicus-curiae.net/podcast/et-si-les-femmes-etaient-lavenir-de-la-tech/',
    },
    {
      title: 'Portrait d’une juriste augmentée : droit, code et criminologie',
      subtitle: 'Podcast · Outside The Lex',
      year: 'févr. 2021',
      href: 'https://www.deezer.com/episode/277764362',
    },
    {
      title: 'Inventaire des bonnes pratiques pour les systèmes algorithmiques dans les services publics',
      subtitle: 'Rapport · Laboratoire de cyberjustice, Université de Montréal',
      year: 'juil. 2019',
      href: 'https://www.cyberjustice.ca/2019/07/24/mise-en-place-de-systemes-algorithmiques-en-vue-dameliorer-la-fourniture-de-services-aux-citoyens-le-laboratoire-devoile-son-inventaire-des-bonnes-pratiques-les-plus-repandues/',
    },
  ],
  organisers: {
    title: 'Pour les organisateurs',
    bio: {
      label: 'Bio courte',
      text: 'Jehanne Dussert est ingénieure et juriste, Group AI Governance Lead chez AXA. Elle pilote la gouvernance de l’IA du Groupe dans 17 pays, avec une priorité sur l’IA agentique et la traduction des règles en code (policy-as-code). Elle a auparavant dirigé la doctrine nationale d’usage de l’IA à la DGFiP. Elle a contribué aux travaux de l’ONU, de la Commission européenne et du Conseil de l’Europe ; son projet open source GovLLM est référencé par l’OCDE.',
    },
    copy: 'Copier',
    copied: 'Copié',
    facts: [
      {
        label: 'Sujets',
        text: 'Gouvernance de l’IA agentique · Conformité vérifiée en continu (policy-as-code) · IA générative dans le secteur public',
      },
      { label: 'Formats & langues', text: 'Keynote, table ronde, atelier · français, anglais' },
    ],
    contact: { label: 'Contact', email: 'research.jehannedussert@gmail.com' },
    // HD photos, e.g. { label: 'Portrait, 3000 × 2000 px', href: '/media/jehanne-dussert-portrait.jpg' }
    photos: { label: 'Photos', items: [] },
  },
}

export default fr
