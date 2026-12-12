import { EyeOff, MapPin, QrCode, ShieldAlert, Vibrate } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";

export const metadata = { title: "Bump 인증 방식" };

const ITEMS = [
  {
    icon: QrCode,
    title: "15초마다 바뀌는 현장 QR",
    body: "운영진 화면의 QR은 15초마다 새로 만들어지고 서명이 들어 있어요. 사진을 찍어 단톡방에 공유해도 금방 만료돼요.",
  },
  {
    icon: Vibrate,
    title: "흔들어서 Bump",
    body: "현장에서 폰을 두세 번 흔들어도 Bump 할 수 있어요. 이때는 QR 없이 위치만 확인하기 때문에 QR보다 증거가 하나 적어요. 리포트에는 QR 인증과 흔들기 인증이 나뉘어 표시되고, 운영진은 증빙이 중요한 활동에서 흔들기를 끌 수 있어요.",
  },
  {
    icon: MapPin,
    title: "활동 장소 반경 안인지 확인",
    body: "QR을 찍거나 폰을 흔든 뒤 기기 위치를 한 번 측정해 활동 장소 반경 안인지 판정해요. 위치 정확도가 낮으면 다시 측정하고, 실내라 판정이 애매하면 운영진에게 수동 승인을 요청할 수 있어요.",
  },
  {
    icon: EyeOff,
    title: "원본 위치는 저장하지 않아요",
    body: "인증 기록에는 판정 결과와 활동 장소까지의 거리·정확도만 남아요. 업체에게는 개인 명단이나 위치 없이 참여 인원 집계만 보여줘요.",
  },
  {
    icon: ShieldAlert,
    title: "한계도 분명히 알려드려요",
    body: "브라우저 위치정보는 오차가 있고 조작될 수도 있어요. 그래서 Bump 기록은 현장 참여를 보여주는 신호이고, 법적 출석 증명으로 쓸 수 없어요. 수동 승인 건은 리포트에 따로 표시돼요.",
  },
];

export default function BumpAboutPage() {
  return (
    <>
      <AppHeader title="Bump 인증 방식" backHref="/about" />
      <section className="bg-white px-5 py-6">
        <h2 className="text-heading font-bold text-navy-900">
          QR이나 흔들기, 그리고 위치로 확인해요
        </h2>
        <p className="mt-2 text-label text-gray-600">
          협찬받은 활동에 부원이 실제로 모였는지를 업체가 확인할 수 있도록, 활동
          현장에서만 할 수 있는 인증을 만들었어요.
        </p>
        <ul className="mt-5 flex flex-col gap-5">
          {ITEMS.map((it) => (
            <li key={it.title} className="flex gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                <it.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-body font-bold text-gray-900">
                  {it.title}
                </h3>
                <p className="mt-0.5 text-label text-gray-600">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
