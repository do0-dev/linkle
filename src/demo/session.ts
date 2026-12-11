// 체험 모드 "로그인" 상태 — 실제 인증 없이, 이 기기에서 로그인 화면을 거쳤는지만 기억한다.
// 키를 바꾸면 이전에 방문한 기기에도 로그인 화면이 다시 한 번 뜬다.
export const LOGIN_KEY = "linkle-login-v2";

export function isDemoLoggedIn(): boolean {
  try {
    return window.localStorage.getItem(LOGIN_KEY) === "1";
  } catch {
    return true;
  }
}

export function setDemoLoggedIn(on: boolean) {
  try {
    if (on) window.localStorage.setItem(LOGIN_KEY, "1");
    else window.localStorage.removeItem(LOGIN_KEY);
  } catch {
    /* 저장할 수 없는 환경이면 무시 */
  }
}
