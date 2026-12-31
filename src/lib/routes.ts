// 라우트 표. 모든 페이지는 (언어 × 종류) 로 생성됩니다. 기본 언어는 src/i18n/config.ts 한 곳에서 바꿉니다.
// Research 는 한 페이지이며 분야별 상세 페이지는 없습니다(D35). 분야는 /research#<slug> 로 찾아갑니다.

export type RouteKind =
  | 'home'
  | 'faculty'
  | 'research'
  | 'facility'
  | 'publications'
  | 'members'
  | 'join'
  | 'contact'
  | 'privacy'
  | 'news'
  | 'gallery';

export interface RouteDef {
  kind: RouteKind;
  /** 언어 접두어 없는 경로. 홈은 '' */
  path: string;
}

export function getRoutes(): RouteDef[] {
  return [
    { kind: 'home', path: '' },
    { kind: 'faculty', path: 'faculty' },
    { kind: 'research', path: 'research' },
    { kind: 'facility', path: 'facility' },
    { kind: 'publications', path: 'publications' },
    { kind: 'members', path: 'members' },
    { kind: 'join', path: 'join' },
    { kind: 'contact', path: 'contact' },
    { kind: 'privacy', path: 'privacy' },
    { kind: 'news', path: 'news' },
    { kind: 'gallery', path: 'gallery' },
  ];
}
