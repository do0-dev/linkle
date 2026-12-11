import { CircleAlert } from "lucide-react";

export function LegalDoc({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="bg-white px-5 py-6">
      <div
        role="note"
        className="mb-6 flex gap-2 rounded-md bg-warning-50 px-4 py-3 text-label text-warning-600"
      >
        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
        <p>
          법률 검토 전 초안입니다. 실제 이용자를 받기 전 전문가 검토를 거쳐
          확정본으로 교체해야 합니다. (docs/PRD.md · 법적 검토 항목)
        </p>
      </div>
      <h2 className="text-heading font-bold text-gray-900">{title}</h2>
      <div className="mt-4 flex flex-col gap-5 text-body text-gray-700 [&_h3]:text-title [&_h3]:font-bold [&_h3]:text-gray-900 [&_li]:ml-4 [&_li]:list-disc [&_ul]:mt-1.5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1">
        {children}
      </div>
    </article>
  );
}
