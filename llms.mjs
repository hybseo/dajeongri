/*
 * llms.txt 만들기 (2026-12-01 추가) — https://dajeongri.com/llms.txt
 *
 * 왜: ChatGPT 같은 AI 검색 도구가 사이트를 빨리 파악하도록, 사이트 소개와 주요 페이지 목록을
 *     정해진 꼴(llms.txt 제안 형식: 제목 · 한 줄 요약 · 묶음별 링크 목록)로 한 파일에 둡니다.
 *     가이드는 "한눈에 보기" 질문·답(src/data/guide-answers.js)도 함께 싣습니다.
 *
 * 어떻게: 빌드가 끝나면 dist/sitemap.xml 의 주소마다 지어진 페이지의 제목·설명을 읽습니다(rss.mjs 와 같은 방식).
 *     장례식장 시도별 페이지(17개)는 목록이 길어지므로 "장례식장 찾기" 한 줄로 대신합니다.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { answers } from './src/data/guide-answers.js';

const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// 묶음: [제목, 이 주소로 시작하는 페이지]
const SECTIONS = [
  ['처음 오셨나요 (상황별 시작점)', '/start/'],
  ['떠나보낸 뒤 (날짜순 할 일)', '/after/'],
  ['정리 가이드', '/guide/'],
  ['정리 도구', '/tools/'],
  ['엔딩노트·체크리스트', '/note/'],
  ['엔딩노트·체크리스트', '/checklist/'],
  ['엔딩노트·체크리스트', '/check/'],
];
const SKIP = new Set(['/', '/privacy/', '/offline/', '/search/', '/app/', '/404/']);

export default function llms() {
  return {
    name: 'dajeongri-llms',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
        const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
        const origin = new URL(urls[0]).origin;
        const page = async (path) => {
          const html = await readFile(join(dist, path, 'index.html'), 'utf8');
          const title = unescape((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/ \| 다정리$/, '').trim();
          const desc = unescape((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '').trim();
          return { title, desc };
        };

        const home = await page('/');
        const groups = new Map();
        for (const url of urls) {
          const path = new URL(url).pathname;
          if (SKIP.has(path)) continue;
          if (/^\/tools\/funeral-homes\/[^/]+\/$/.test(path)) continue; // 시도별 장례식장 페이지는 생략
          const sec = SECTIONS.find(([, pre]) => path.startsWith(pre));
          const name = sec ? sec[0] : '그 밖의 안내';
          const { title, desc } = await page(path);
          const slug = path.match(/^\/guide\/([^/]+)\/$/)?.[1];
          const qa = slug ? answers[slug] : null;
          const line = qa
            ? `- [${title}](${url}): ${qa.q} ${qa.a}`
            : `- [${title}](${url}): ${desc}`;
          if (!groups.has(name)) groups.set(name, []);
          groups.get(name).push(line);
        }

        const order = [...new Set([...SECTIONS.map(([n]) => n), '그 밖의 안내'])];
        const body = order.filter((n) => groups.has(n)).map((n) => `## ${n}\n\n${groups.get(n).join('\n')}`).join('\n\n');
        const txt = `# 다정리

> ${home.desc}

다정리(${origin})는 가족을 떠나보낸 사람, 살 날이 얼마 남지 않은 사람, 죽음을 미리 준비하는 중장년이 생전 준비와 돌봄, 장례, 사후 절차를 한 자리에서 안내받고 정리할 수 있는 무료 한국어 사이트입니다. 회원가입이 없고, 엔딩노트에 쓴 내용은 이용자 기기 밖으로 나가지 않습니다. 정리 가이드는 글마다 근거 법조문·공식 출처·확인일을 표시합니다. 일반 정보이며 개별 법률·세무·의료 상담이 아닙니다.

${body}
`;
        await writeFile(join(dist, 'llms.txt'), txt, 'utf8');
        logger.info(`llms.txt 생성: ${[...groups.values()].reduce((n, l) => n + l.length, 0)}개 페이지`);
      },
    },
  };
}
