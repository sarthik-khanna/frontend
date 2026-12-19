"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useNavigationGuard } from "./navigation-guard";

type GuardedLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & { href: string };

/** A link that respects unsaved changes on the current page. */
export function GuardedLink({ href, ...props }: GuardedLinkProps) {
  const { onLinkClick } = useNavigationGuard();
  return <Link href={href} onClick={(event) => onLinkClick(event, href)} {...props} />;
}
