import { AppHeader } from "@/components/layout/app-header";
import { LegalDoc } from "@/components/shared/legal-doc";

export const metadata = { title: "이용약관" };

export default function TermsPage() {
  return (
    <>
      <AppHeader title="이용약관" backHref="/my" tools={false} />
      <LegalDoc title="링클 이용약관 (초안)">
        <section>
          <h3>서비스의 성격</h3>
          <p>
            링클은 대학 동아리와 업체가 제휴를 제안·협의하고, 활동 참여와 홍보
            이행을 기록하도록 돕는 플랫폼입니다. 제휴 계약의 당사자는 동아리와
            업체이며, 링클은 계약 당사자가 아닙니다.
          </p>
        </section>
        <section>
          <h3>Bump 인증의 한계</h3>
          <p>
            Bump는 QR과 기기 위치를 이용한 현장 참여 신호입니다. 브라우저
            위치정보는 기기 설정·환경에 따라 오차가 있거나 조작될 수 있으므로,
            Bump 기록을 법적 출석 증명으로 사용할 수 없습니다.
          </p>
        </section>
        <section>
          <h3>이용자의 의무</h3>
          <ul>
            <li>타인의 계정 사용, 위치 조작, 허위 증빙 제출을 금지합니다.</li>
            <li>합의된 제휴 조건은 양측의 재승인 없이 변경할 수 없습니다.</li>
          </ul>
        </section>
      </LegalDoc>
    </>
  );
}
