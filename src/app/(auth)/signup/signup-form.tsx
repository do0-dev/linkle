"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { signUp } from "@/server/actions/auth";

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, null);
  if (state?.ok) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <MailCheck className="size-7" aria-hidden />
        </div>
        <p className="mt-4 text-title font-bold text-gray-900">
          메일함을 확인해 주세요
        </p>
        <p className="mt-1.5 text-label text-gray-600">{state.message}</p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/login">로그인 화면으로</Link>
        </Button>
      </div>
    );
  }
  const e = state?.fieldErrors;
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <Field label="이름(활동명)" htmlFor="displayName" error={e?.displayName}>
        <Input
          id="displayName"
          name="displayName"
          autoComplete="name"
          maxLength={30}
          required
          aria-invalid={Boolean(e?.displayName)}
        />
      </Field>
      <Field
        label="이메일"
        htmlFor="email"
        error={e?.email}
        hint="학교 이메일이 아니어도 돼요."
      >
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          aria-invalid={Boolean(e?.email)}
        />
      </Field>
      <Field
        label="비밀번호"
        htmlFor="password"
        error={e?.password}
        hint="8자 이상"
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          aria-invalid={Boolean(e?.password)}
        />
      </Field>
      <div className="rounded-md bg-gray-50 px-4 py-3">
        <label className="flex items-start gap-2.5 text-label text-gray-700">
          <input
            type="checkbox"
            name="agreeTerms"
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
            required
          />
          <span>
            <Link
              href="/legal/terms"
              target="_blank"
              className="font-semibold underline underline-offset-2"
            >
              이용약관
            </Link>
            과{" "}
            <Link
              href="/legal/privacy"
              target="_blank"
              className="font-semibold underline underline-offset-2"
            >
              개인정보 처리방침
            </Link>
            에 동의해요. (필수)
            <span className="mt-1 block text-caption text-gray-500">
              위치정보는 Bump 인증을 시작할 때 별도로 동의를 받아요.
            </span>
          </span>
        </label>
        {e?.agreeTerms && (
          <p className="mt-2 text-label text-danger-600">{e.agreeTerms}</p>
        )}
      </div>
      {state?.message && (
        <p
          role="alert"
          className="rounded-md bg-danger-50 px-3 py-2.5 text-label text-danger-600"
        >
          {state.message}
        </p>
      )}
      <Button type="submit" size="lg" block disabled={pending} className="mt-2">
        {pending ? "가입 중…" : "가입하기"}
      </Button>
      <p className="text-center text-label text-gray-500">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="font-semibold text-brand-700">
          로그인
        </Link>
      </p>
    </form>
  );
}
