"use client";

import { Drawer } from "vaul";
import * as React from "react";
import { cn } from "@/lib/utils";

/** 모바일 바텀시트. 데스크톱에서도 같은 컴포넌트를 쓰되 폭을 제한한다. */
export function BottomSheet({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>}
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-gray-900/40" />
        <Drawer.Content
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-xl bg-white pb-safe shadow-sheet outline-none",
          )}
        >
          <div
            className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-gray-200"
            aria-hidden
          />
          <div className="px-5 pb-2 pt-4">
            <Drawer.Title className="text-title font-bold text-gray-900">
              {title}
            </Drawer.Title>
            {description ? (
              <Drawer.Description className="mt-1 text-label text-gray-500">
                {description}
              </Drawer.Description>
            ) : (
              <Drawer.Description className="sr-only">
                {title}
              </Drawer.Description>
            )}
          </div>
          <div className="overflow-y-auto px-2 pb-4">{children}</div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export const SheetClose = Drawer.Close;
