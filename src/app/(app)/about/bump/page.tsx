import { EyeOff, MapPin, ShieldAlert, Trophy, Vibrate } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";

export const metadata = { title: "Bump 즐기는 법" };

const ITEMS = [
  {
    icon: Vibrate,
    title: "흔들면 Bump!",
    body: "동아리 활동 현장에서 폰을 세 번 흔들면 Bump 돼요. 한 번에 우리 동아리 +10점, 함께 온 친구들과 같은 활동에 기록이 쌓여요. 흔들기 어려우면 가운데 버튼을 눌러도 돼요.",
  },
  {
    icon: Trophy,
    title: "주간 Bump League",
    body: "모인 점수로 동아리끼리 매주 겨뤄요. 총점과 참여율 두 가지 순위가 있어서 작은 동아리도 1위를 할 수 있어요. 순위가 오르내리는 걸 보는 게 재미예요.",
  },
  {
    icon: MapPin,
    title: "공정하게 겨루려고 위치를 살짝 확인해요",
    body: "집에서 흔들어 점수를 얻으면 리그가 재미없어지니까, 활동 시간 안에 활동 장소 근처에서만 Bump 돼요. 운영진이 더 엄격하게 하고 싶으면 15초마다 바뀌는 QR로만 받게 할 수도 있어요.",
  },
  {
    icon: EyeOff,
    title: "원본 위치는 저장하지 않아요",
    body: "기록에는 Bump 여부와 활동 장소까지의 거리·정확도만 남아요. 업체에게는 개인 명단이나 위치 없이 참여 인원 집계만 보여줘요.",
  },
  {
    icon: ShieldAlert,
    title: "한계도 분명히 알려드려요",
    body: "브라우저 위치정보는 오차가 있고 조작될 수도 있어요. 그래서 Bump 기록은 현장 참여를 보여주는 신호일 뿐 법적 출석 증명으로 쓸 수 없어요. 업체 리포트에는 QR·흔들기·운영진 확인 건수를 나눠 보여줘요.",
  },
];

export default function BumpAboutPage() {
  return (
    <>
      <AppHeader title="Bump 즐기는 법" backHref="/about" />
      <section className="bg-white px-5 py-6">
        <h2 className="text-heading font-bold text-navy-900">
          흔들고, 모으고, 겨뤄요
        </h2>
        <p className="mt-2 text-label text-gray-600">
          Bump는 동아리 활동에 재미를 더하는 링클의 시그니처예요. 모이면 흔들고,
          점수가 쌓이고, 다른 동아리와 순위를 겨뤄요.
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
