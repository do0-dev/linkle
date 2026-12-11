import { describe, expect, it } from "vitest";
import { josa, withRo } from "./utils";

describe("josa", () => {
  it("받침에 따라 조사를 고른다", () => {
    expect(josa("안암 FC", "을", "를")).toBe("안암 FC를");
    expect(josa("하울링", "을", "를")).toBe("하울링을");
    expect(josa("그루브", "을", "를")).toBe("그루브를");
    expect(josa("책방 오후", "이", "가")).toBe("책방 오후가");
  });
  it("로/으로", () => {
    expect(withRo("하루한끼")).toBe("하루한끼로");
    expect(withRo("그린코트 실내테니스")).toBe("그린코트 실내테니스로");
    expect(withRo("브레드랩")).toBe("브레드랩으로");
    expect(withRo("하울링")).toBe("하울링으로");
    expect(withRo("모임터 안암")).toBe("모임터 안암으로");
    expect(withRo("물결")).toBe("물결로");
  });
});
