"use client";

import { useMutation } from "@tanstack/react-query";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/config/routes";
import { authApi } from "@/features/auth/api/auth.api";
import type { DashboardUser } from "./dashboard-shell";

export function UserMenu({ user }: { user: DashboardUser }) {
  const router = useRouter();
  const logout = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => router.replace(ROUTES.login),
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-surface hover:bg-surface-subtle flex h-15.75 w-full items-center gap-2.5 rounded-md border px-2.5 py-2.25 text-left transition-colors">
        <Avatar
          initial={user.name}
          className="bg-avatar text-caption text-content-inverse [&>span]:text-content-inverse size-8"
        />
        <span className="min-w-0 flex-1">
          <span className="text-small text-content block truncate font-semibold">{user.name}</span>
          <span className="text-tiny text-content-tertiary block truncate">{user.contact}</span>
        </span>
        <ChevronsUpDown className="text-content-secondary size-4 shrink-0" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        side="top"
        className="w-(--radix-dropdown-menu-trigger-width)"
      >
        <DropdownMenuItem onSelect={() => logout.mutate()} destructive>
          <LogOut className="size-4" aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
