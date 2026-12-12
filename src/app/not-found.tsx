import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-white px-6 text-center">
      <Logo />
      <p className="mt-8 text-heading font-bold text-gray-900">
        페이지를 찾을 수 없어요
      </p>
      <p className="mt-1.5 text-label text-gray-500">
        주소가 바뀌었거나 비공개로 전환된 페이지일 수 있어요.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">홈으로</Link>
      </Button>
    </main>
  );
}
