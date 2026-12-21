import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import lit from "@astrojs/lit";

const BASE = '/manufacturing-geo-guide';
const SITE = 'https://chenjiyong-2026.github.io';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE, // GitHub Pages 项目页路径前缀
  trailingSlash: 'always',
  sitemap: true,
  integrations: [
    sitemap({
      // 排除无需收录的页面（表单成功页、兼容跳转页），与 robots.txt 保持一致
      filter: (page) => !page.includes('contact-thank-you') && !page.includes('/contact/'),
    }),
    mdx(),
    lit(),
    icon(),
  ],
});
