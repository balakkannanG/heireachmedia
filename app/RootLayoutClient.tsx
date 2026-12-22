"use client";

import { ReactNode } from "react";
import {
  PreloaderCompleteContext,
  usePreloader,
} from "@/lib/hooks/usePreloader";
import Preloader from "@/lib/ui/preloader";

interface RootLayoutClientProps {
  children: ReactNode;
}

export default function RootLayoutClient({
  children,
}: RootLayoutClientProps) {
  const { showPreloader, completePreloader } = usePreloader();

  return (
    <>
      {showPreloader && <Preloader onComplete={completePreloader} />}
      <PreloaderCompleteContext.Provider value={!showPreloader}>
        <div
          style={{
            opacity: 1,
            pointerEvents: showPreloader ? "none" : "auto",
          }}
        >
          {children}
        </div>
      </PreloaderCompleteContext.Provider>
        {/* {children} */}
    </>
  );
}
