"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { signIn } from "@/server/actions/auth";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      <Field label="이메일" htmlFor="email">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
        />
      </Field>
      <Field label="비밀번호" htmlFor="password">
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </Field>
      {state?.message && (
        <p
          role="alert"
          className="rounded-md bg-danger-50 px-3 py-2.5 text-label text-danger-600"
        >
          {state.message}
        </p>
      )}
      <Button type="submit" size="lg" block disabled={pending} className="mt-2">
        {pending ? "로그인 중…" : "로그인"}
      </Button>
      <p className="text-center text-label text-gray-500">
        처음이신가요?{" "}
        <Link
          href={`/signup${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}
          className="font-semibold text-brand-700"
        >
          회원가입
        </Link>
      </p>
    </form>
  );
}
