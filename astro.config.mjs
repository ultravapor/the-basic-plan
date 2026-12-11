// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';
import { NOINDEX_PATHS } from './src/noindex-paths.mjs';

// 배포 도메인이 정해지면 여기만 바꾸면 됩니다.
// 메인 도메인(www.thebasicplan.co.kr)은 아임웹으로 이전 — 이 콘텐츠 사이트는
// Vercel 기본 주소로 운영한다. sitemap/canonical/JSON-LD가 전부 이 값을 쓴다.
export default defineConfig({
  site: 'https://the-basic-plan-ultravapor.vercel.app',
  trailingSlash: 'always',
  // 광고 랜딩 등 noindex 페이지는 사이트맵에서 제외 (src/noindex-paths.mjs)
  integrations: [sitemap({ filter: (page) => !NOINDEX_PATHS.includes(new URL(page).pathname) })],
  markdown: {
    // 본문에서 한 줄 = 한 문장으로 쓰면, 단일 줄바꿈이 실제 <br> 로 렌더링됩니다(가독성).
    remarkPlugins: [remarkBreaks],
  },
  build: {
    // 핵심 콘텐츠를 JavaScript 실행 없이 읽을 수 있도록 정적 HTML로 빌드합니다.
    format: 'directory',
  },
});
