"use client";

import jsQR from "jsqr";
import { useEffect, useRef, useState } from "react";

type ScanError = "permission" | "unavailable";

/** 후면 카메라로 QR 을 읽는다. 찾으면 onResult 를 한 번 호출하고 카메라를 끈다. */
export function QrScanner({
  onResult,
  onError,
}: {
  onResult: (text: string) => void;
  onError: (e: ScanError) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let timer: number | undefined;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) return onError("unavailable");
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      } catch (e) {
        return onError(
          (e as DOMException)?.name === "NotAllowedError"
            ? "permission"
            : "unavailable",
        );
      }
      const video = videoRef.current;
      if (!video) return;
      video.srcObject = stream;
      video.setAttribute("playsinline", "true");
      await video.play().catch(() => {});
      setReady(true);
      const tick = () => {
        if (done.current || !ctx) return;
        if (video.readyState >= 2 && video.videoWidth) {
          const w = Math.min(640, video.videoWidth);
          const h = Math.round((video.videoHeight / video.videoWidth) * w);
          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(video, 0, 0, w, h);
          const code = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, {
            inversionAttempts: "dontInvert",
          });
          if (code?.data) {
            done.current = true;
            onResult(code.data);
            return;
          }
        }
        timer = window.setTimeout(tick, 200);
      };
      tick();
    })();

    return () => {
      done.current = true;
      if (timer) window.clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 마운트 시 한 번만 카메라를 연다
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-lg bg-gray-900">
      <video ref={videoRef} className="size-full object-cover" muted />
      <div
        className="pointer-events-none absolute inset-8 rounded-lg border-2 border-white/80"
        aria-hidden
      />
      {!ready && (
        <p className="absolute inset-0 flex items-center justify-center text-label text-white/80">
          카메라를 여는 중…
        </p>
      )}
    </div>
  );
}
