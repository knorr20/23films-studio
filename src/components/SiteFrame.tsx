"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";

export function SiteFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  // The landing page supplies its own navigation, main and footer.
  if (usePathname() === "/") return <>{children}</>;
  return (
    <>
      <Header />
      <main>{children}</main>
      {footer}
    </>
  );
}
