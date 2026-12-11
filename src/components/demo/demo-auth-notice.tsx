import Link from "next/link";
import { Button } from "@/components/ui/button";

/** 체험 모드에서는 계정이 필요 없다 */
export function DemoAuthNotice() {
  return (
    <div className="py-6">
      <h1 className="text-display font-bold text-gray-900">
        로그인 없이 체험해 보세요
      </h1>
      <p className="mt-2 text-body text-gray-600">
        지금은 체험 모드예요. 상단의 역할 버튼으로 부원·동아리 운영진·업체를
        바꿔가며 모든 기능을 써볼 수 있어요. 데이터는 이 기기에만 저장돼요.
      </p>
      <Button asChild size="lg" block className="mt-8">
        <Link href="/">체험 시작하기</Link>
      </Button>
    </div>
  );
}
