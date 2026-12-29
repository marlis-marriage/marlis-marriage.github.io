import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'GSTFT',
  tagline: 'God Save the Fucking Tinder!',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: process.env.DOCS_URL ?? 'https://example.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: process.env.DOCS_BASE_URL ?? '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: process.env.GITHUB_REPOSITORY_OWNER ?? 'gstft',
  projectName: process.env.GITHUB_REPOSITORY_NAME ?? 'gstft-cookbook',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'sk'],
  },

  plugins: [
    './plugins/recipe-routes.cjs',
    [
      '@docusaurus/plugin-client-redirects',
      {
        createRedirects(existingPath: string) {
          const routes: Record<string, string> = {
            story: 'geschichte',
            recipes: 'rezepte',
            guests: 'gaeste',
            family: 'familie',
          };
          const match = existingPath.match(/^\/(story|recipes|guests|family)(\/.*)?$/);
          return match ? `/${routes[match[1]]}${match[2] ?? ''}` : undefined;
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
    },
    navbar: {
      title: 'GSTFT',
      logo: {
        alt: 'GSTFT',
        src: 'img/favicon.svg',
      },
      items: [
        {to: '/', label: 'Startseite', position: 'left'},
        {to: '/story', label: 'Unsere Geschichte', position: 'left'},
        {to: '/recipes', label: 'Rezepte', position: 'left'},
        {to: '/guests', label: 'Unsere Gäste', position: 'left'},
        {to: '/family', label: 'Unsere Familie', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [],
      copyright: 'GSTFT - persönliche Familienerinnerungen',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
