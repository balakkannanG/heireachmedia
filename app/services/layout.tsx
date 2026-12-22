import type { ReactNode } from "react";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <div className="w-full overflow-x-clip">{children}</div>;
}
