import { createContext, useState, useEffect } from "react";

export const PreloaderCompleteContext = createContext(false);

export const usePreloader = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    // Check if app is already initialized (client-side navigation)
    const isInitialized = sessionStorage.getItem("app_initialized");

    if (isInitialized) {
      // Skip preloader on client-side navigation
      setShowPreloader(false);
    }

    // Mark app as initialized after first render
    sessionStorage.setItem("app_initialized", "true");

    // Clear the flag on page unload so it shows again on refresh/F5
    const handleBeforeUnload = () => {
      sessionStorage.removeItem("app_initialized");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const completePreloader = () => {
    setShowPreloader(false);
  };

  return { showPreloader, completePreloader };
};
