/*
 * 고친 기록 (2026-12-26 추가). 가이드·계산기 맨 아래와 /updates/ 에 보입니다.
 *
 * 내용을 고칠 때마다 맨 위에 한 줄을 더해 주세요.
 *   date  고쳐서 올린 날 (YYYY-MM-DD)
 *   kind  새로 추가 · 법 개정 · 보완 · 바로잡음  (틀린 것을 고쳤으면 숨기지 말고 "바로잡음")
 *   pages 고친 페이지 [주소, 이름]
 *   text  무엇이 어떻게 달라졌는지
 *
 * "다음 확인 예정"은 가이드의 확인일(checked)에서 6개월 뒤 달입니다. 확인하면 checked 를 새 날짜로 바꾸세요.
 */
export const CHECK_MONTHS = 6;

export const changes = [
  { date: '2026-12-26', kind: '새로 추가', pages: [['/guide/division/', '상속재산 분할협의서']], text: '분할협의서가 필요한 때, 적을 내용, 도장과 서류를 정리한 가이드를 올렸습니다.' },
  { date: '2026-12-26', kind: '새로 추가', pages: [['/guide/pet/', '반려동물']], text: '반려동물을 맡길 준비와 등록 소유자 변경을 정리한 가이드를 올렸습니다. 엔딩노트에도 돌보는 방법을 적는 칸을 더했습니다.' },
  { date: '2026-12-26', kind: '새로 추가', pages: [['/tools/inheritance-share/', '상속 몫 계산기']], text: '가족을 고르면 법이 정한 비율과 금액을 보여 주는 계산기를 올렸습니다.' },
  { date: '2026-12-24', kind: '바로잡음', pages: [['/tools/deadlines/', '상속 기한 계산기']], text: '마지막 날이 공휴일과 겹치면 다음 평일로 넘기도록 고쳤습니다. 전에는 토·일요일만 넘겼습니다.' },
  { date: '2026-12-24', kind: '법 개정', pages: [['/guide/heirs/', '상속 순위와 몫'], ['/guide/will/', '유언']], text: '2026년에 바뀐 유류분과 대습상속 내용을 반영했습니다.' },
  { date: '2026-12-24', kind: '법 개정', pages: [['/guide/inheritance-tax/', '상속세']], text: '2026년 12월 22일 공포된 상속세법 개정 내용을 더했습니다.' },
  { date: '2026-12-24', kind: '바로잡음', pages: [['/guide/burial/', '모셔질 곳'], ['/guide/funeral-cost/', '장례 비용']], text: '서울시립 봉안당과 수목장은 자리가 다 차 새로 모실 수 없다는 내용으로 고쳤습니다.' },
  { date: '2026-12-24', kind: '보완', pages: [['/guide/care-home/', '요양원·장기요양']], text: '요양병원 간병비 시범사업 계획을 더했습니다.' },
  { date: '2026-12-24', kind: '보완', pages: [['/guide/life-sustaining/', '사전연명의료의향서']], text: '연명의료 제도와 관련한 최근 논의를 더했습니다.' },
  { date: '2026-12-01', kind: '보완', pages: [['/guide/heirs/', '상속 순위와 몫'], ['/guide/will/', '유언']], text: '상속권을 잃게 하는 제도(상속권 상실 선고)를 더했습니다.' },
  { date: '2026-12-01', kind: '바로잡음', pages: [['/tools/funeral-homes/', '장례식장 찾기']], text: '없어진 홈페이지 주소를 빼고, 바뀐 장례식장 이름을 고쳤습니다.' },
];

export const changesFor = (path) => changes.filter((c) => c.pages.some(([p]) => p === path));

export const koDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${y}년 ${m}월 ${d}일`; };

/* "2026년 12월 24일" → "2027년 6월" */
export function nextCheck(checked) {
  const m = String(checked).match(/(\d{4})년\s*(\d{1,2})월/);
  if (!m) return '';
  const n = Number(m[1]) * 12 + Number(m[2]) - 1 + CHECK_MONTHS;
  return `${Math.floor(n / 12)}년 ${(n % 12) + 1}월`;
}
