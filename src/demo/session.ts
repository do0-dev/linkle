// 체험 모드 "로그인" 상태 — 실제 인증 없이, 이번 방문(브라우저 탭)에서 로그인 화면을 거쳤는지만 기억한다.
// sessionStorage 라서 탭을 닫거나 QR로 새로 들어오면 다시 로그인 화면부터 시작한다.
// 새로고침이나 앱 안 이동에서는 유지된다. 체험 데이터(linkle-demo-v4)는 기기에 그대로 남는다.
export const LOGIN_KEY = "linkle-login-v3";
const LEGACY_KEYS = ["linkle-login-v1", "linkle-login-v2"];

export function isDemoLoggedIn(): boolean {
  try {
    // 예전 버전이 기기에 남긴 로그인 기억은 지운다
    for (const k of LEGACY_KEYS) window.localStorage.removeItem(k);
    return window.sessionStorage.getItem(LOGIN_KEY) === "1";
  } catch {
    return true;
  }
}

export function setDemoLoggedIn(on: boolean) {
  try {
    if (on) window.sessionStorage.setItem(LOGIN_KEY, "1");
    else window.sessionStorage.removeItem(LOGIN_KEY);
  } catch {
    /* 저장할 수 없는 환경이면 무시 */
  }
}
