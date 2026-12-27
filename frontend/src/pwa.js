// Turns on offline support and "Add to Home Screen" for the deployed site.
export function registerServiceWorker() {
  // skipped in local dev and inside the Capacitor Android app
  if (!import.meta.env.PROD || window.Capacitor?.isNativePlatform?.()) return;
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
