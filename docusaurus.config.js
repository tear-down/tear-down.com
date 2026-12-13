// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "tear•down",
  tagline: "Reveal Hidden.",
  url: "https://tear-down.com",
  baseUrl: "/",
  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },
  favicon: "img/favicon.ico",
  organizationName: "tear-down",
  projectName: "tear-down.com",

  presets: [
    [
      "@docusaurus/preset-classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: "./docs",
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl: "https://github.com/tear-down/tear-down.com/edit/master/",
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        logo: {
          alt: "Logo",
          src: "img/logo.svg",
          srcDark: "img/logo-inverted.svg",
        },
        items: [
          {
            type: "dropdown",
            label: "Brands",
            position: "left",
            items: [
              {
                type: "doc",
                docId: "dji/index",
                label: "DJI",
              },
              {
                type: "doc",
                docId: "ht-instruments/index",
                label: "HT Instruments",
              },
              {
                type: "doc",
                docId: "kurtz-ersa/index",
                label: "Kurtz Ersa",
              },
              {
                type: "doc",
                docId: "nord/index",
                label: "Nord",
              },
              {
                type: "doc",
                docId: "texas-instruments/index",
                label: "Texas Instruments",
              },
              {
                type: "doc",
                docId: "yamaha/index",
                label: "Yamaha",
              },
            ],
          },
          {
            href: "https://github.com/tear-down/tear-down.com",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
