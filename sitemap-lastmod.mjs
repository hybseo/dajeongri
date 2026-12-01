/*
 * 사이트맵에 "마지막으로 고친 날"(lastmod) 넣기 (2026-12-01 추가)
 *
 * 왜: 구글·네이버는 lastmod 가 바뀐 페이지를 먼저 다시 읽어 갑니다. 가이드를 고치면 더 빨리 반영됩니다.
 *
 * 어떻게: 빌드가 끝나면 dist/sitemap.xml 의 주소마다 지어진 페이지에서 날짜를 찾습니다.
 *   1) 가이드: 구조화 정보의 dateModified (= 화면의 "내용 확인" 날짜)
 *   2) 그 밖의 페이지: 화면에 적힌 "확인일 ○년 ○월 ○일" / "시행일 ○년 ○월 ○일" 가운데 가장 늦은 날
 *   3) 장례식장 찾기: 원자료를 받은 날과 보정한 날(funeral-homes-fixes.json) 가운데 늦은 날
 *   날짜를 찾지 못한 페이지(첫 화면, 도구 등)는 lastmod 를 넣지 않습니다. 틀린 날짜보다 없는 편이 낫습니다.
 * 가이드 내용을 고칠 때 "내용 확인" 날짜를 함께 바꾸면 사이트맵도 저절로 바뀝니다.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pad = (n) => String(n).padStart(2, '0');

export default function sitemapLastmod() {
  return {
    name: 'dajeongri-sitemap-lastmod',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const file = join(dist, 'sitemap.xml');
        let xml = await readFile(file, 'utf8');
        const fh = JSON.parse(await readFile(new URL('./src/data/funeral-homes.json', import.meta.url), 'utf8')).meta;
        const fx = JSON.parse(await readFile(new URL('./src/data/funeral-homes-fixes.json', import.meta.url), 'utf8'));
        const fhDate = [fh.fetched, fx.checked].filter(Boolean).sort().pop();
        let n = 0;
        const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)];
        for (const [whole, loc] of urls) {
          const path = new URL(loc).pathname;
          let date = null;
          if (path.startsWith('/tools/funeral-homes/')) date = fhDate;
          else {
            let html = '';
            try { html = await readFile(join(dist, path, 'index.html'), 'utf8'); } catch { /* 없는 페이지는 건너뜀 */ }
            const dm = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
            if (dm) date = dm[1];
            else {
              const found = [...html.matchAll(/(?:확인일|시행일)\s*(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/g)]
                .map((m) => `${m[1]}-${pad(m[2])}-${pad(m[3])}`).sort();
              date = found.pop() || null;
            }
          }
          if (date) { xml = xml.replace(whole, `<url><loc>${loc}</loc><lastmod>${date}</lastmod></url>`); n++; }
        }
        await writeFile(file, xml, 'utf8');
        logger.info(`sitemap lastmod: ${n}/${urls.length}개 페이지에 날짜를 넣었습니다`);
      },
    },
  };
}
