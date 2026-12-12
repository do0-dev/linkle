import { AppHeader } from "@/components/layout/app-header";
import { LegalDoc } from "@/components/shared/legal-doc";

export const metadata = { title: "개인정보 처리방침" };

export default function PrivacyPage() {
  return (
    <>
      <AppHeader title="개인정보 처리방침" backHref="/my" tools={false} />
      <LegalDoc title="개인정보 처리방침 (초안)">
        <section>
          <h3>수집하는 정보</h3>
          <ul>
            <li>필수: 이메일, 비밀번호(암호화 저장), 이름(활동명)</li>
            <li>선택: 학교, 전공, 한 줄 소개, 프로필 사진</li>
            <li>
              활동 기록: 동아리 가입·역할, 활동 일정, Bump 인증 결과, 작성한
              게시물·메시지
            </li>
            <li>
              업체 담당자: 업체명, 사업자등록번호, 연락처 (업체 구성원과
              운영팀만 열람)
            </li>
          </ul>
        </section>
        <section>
          <h3>위치정보 처리 (Bump 인증)</h3>
          <ul>
            <li>
              이용자가 Bump 인증을 직접 시작한 순간에만 현재 위치를 한 번
              측정합니다. 상시 위치 추적은 하지 않습니다.
            </li>
            <li>
              측정한 좌표는 서버에서 활동 장소와의 거리를 계산하는 데만 쓰고
              저장하지 않습니다.
            </li>
            <li>
              저장하는 값: 인증 결과, 활동 장소까지의 거리(m), 측정 정확도(m),
              측정·수신 시각
            </li>
            <li>
              제휴업체에는 개인별 기록이 아닌 참여 인원 집계와 인증
              유형(자동/수동)만 제공합니다.
            </li>
          </ul>
        </section>
        <section>
          <h3>이용 목적</h3>
          <ul>
            <li>
              회원 식별, 동아리 가입·운영, 제휴 매칭과 이행 관리, 활동 성과
              리포트 작성
            </li>
            <li>부정 인증 방지(시도 횟수 제한, 감사 기록)</li>
          </ul>
        </section>
        <section>
          <h3>보관 기간과 파기</h3>
          <p>
            회원 탈퇴 시 지체 없이 파기하며, 관계 법령에 따라 보관이 필요한
            정보는 해당 기간 동안 분리 보관합니다. (구체 기간은 법률 검토 후
            확정)
          </p>
        </section>
      </LegalDoc>
    </>
  );
}
