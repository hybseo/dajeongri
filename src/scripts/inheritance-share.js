/*
 * 법정상속분 계산 (2026-12-26 추가). /tools/inheritance-share/ 에서 씁니다.
 * 근거(2026-12-26 확인): 민법 제1000조(순위), 제1001조(대습상속), 제1003조(배우자), 제1009조(상속분), 제1010조(대습상속분)
 *
 * 규칙
 *   1순위 자녀 → 2순위 부모, 안 계시면 조부모 → 3순위 형제자매. 앞 순위가 있으면 뒤 순위는 받지 않습니다.
 *   배우자는 1·2순위와 함께 받고(다른 상속인 한 사람의 1.5배), 둘 다 없으면 혼자 받습니다.
 *   먼저 떠난 자녀·형제자매의 몫은 그 배우자(1.5)와 자녀(1)가 나눠 받습니다. 둘 다 없으면 그 몫은 세지 않습니다.
 * 비율은 분수(n/d)로 정확히 셉니다.
 */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const frac = (n, d) => { const g = gcd(n, d); return { n: n / g, d: d / g }; };

export function computeShares({ spouse = false, children = 0, childBranches = [], parents = 0, grandparents = 0, siblings = 0, siblingBranches = [] }) {
  const valid = (list) => list.filter((b) => b.spouse || b.children > 0);
  const rows = [];
  const add = (who, count, f) => rows.push({ who, count, ...f });

  const split = (withSpouse, living, branches, names) => {
    const heads = living + branches.length;
    const total = (withSpouse ? 3 : 0) + heads * 2; // 배우자 1.5 : 1 을 3 : 2 로
    if (withSpouse) add('배우자', 1, frac(3, total));
    if (living) add(names.living, living, frac(2, total));
    branches.forEach((b, i) => {
      const inner = (b.spouse ? 3 : 0) + b.children * 2;
      const tag = branches.length > 1 ? `${names.gone} ${i + 1}` : names.gone;
      if (b.spouse) add(`${tag}의 배우자`, 1, frac(2 * 3, total * inner));
      if (b.children) add(`${tag}의 자녀`, b.children, frac(2 * 2, total * inner));
    });
  };

  const cb = valid(childBranches);
  if (children + cb.length > 0) { split(spouse, children, cb, { living: '자녀', gone: '먼저 떠난 자녀' }); return { rank: 1, rows }; }
  if (parents > 0) { split(spouse, parents, [], { living: '부모님' }); return { rank: 2, rows }; }
  if (grandparents > 0) { split(spouse, grandparents, [], { living: '조부모님' }); return { rank: 2, rows }; }
  if (spouse) { add('배우자', 1, frac(1, 1)); return { rank: 0, rows }; }
  const sb = valid(siblingBranches);
  if (siblings + sb.length > 0) { split(false, siblings, sb, { living: '형제자매', gone: '먼저 떠난 형제자매' }); return { rank: 3, rows }; }
  return { rank: 4, rows };
}
