import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Software Development for FRC Students',
  tagline: 'Learn Java Software Development by Reading Real Robot Code',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://frc1076.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/frc-software-handbook/',

  // GitHub pages deployment config.
  organizationName: 'frc1076', // PiHi Samurai GitHub org
  projectName: 'frc-software-handbook', // Your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Edit this to point to your repo
          editUrl: 'https://github.com/frc1076/frc-software-handbook/tree/main/',
        },
        blog: false, // Disable blog for now
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',
    navbar: {
      title: 'Home',
      logo: {
        alt: 'PiHi Samurai Team 1076',
        src: 'https://images.squarespace-cdn.com/content/v1/57fa832915d5dbb87f76870e/1484013086104-1GS8CQ5ESQQ9W1IM4TI7/PihiSamurai+SUPER+WHITE+TIGHT.png',
        width: 120,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://pihisamurai.org/',
          label: 'Team Website',
          position: 'right',
        },
        {
          href: 'https://github.com/frc1076/frc-software-handbook',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Resources',
          items: [
            {
              label: 'WPILib Documentation',
              href: 'https://docs.wpilib.org',
            },
            {
              label: 'FIRST Robotics',
              href: 'https://www.firstinspires.org/robotics/frc',
            },
            {
              label: 'Chief Delphi',
              href: 'https://www.chiefdelphi.com',
            },
          ],
        },
        {
          title: 'PiHi Samurai',
          items: [
            {
              label: 'Team Website',
              href: 'https://pihisamurai.org/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/frc1076',
            },
            {
              label: 'Team 1076',
              href: 'https://www.thebluealliance.com/team/1076',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} PiHi Samurai Team 1076.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'gradle', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
